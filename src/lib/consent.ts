// Cookie consent: Google Analytics and the Meta pixel stay off until a visitor says yes.
// Only client components import this file. Nothing here touches the browser at module load.
// The privacy policy describes this behaviour: change src/app/privacy/page.tsx in the same commit.

export type Choice = "yes" | "no";
export type Tracker = "ga" | "meta";
export type ConsentState = { choice: Choice | null; open: boolean };

type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  push: Pixel;
  loaded: boolean;
  version: string;
  queue: IArguments[];
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    _fbq?: Pixel;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(ga) ? ga : "";
export const PIXEL_ID = /^\d{5,20}$/.test(pixel) ? pixel : "";
export const TRACKERS: readonly Tracker[] = process.env.NODE_ENV === "development" ? [] : [
  ...(GA_ID ? ["ga" as const] : []),
  ...(PIXEL_ID ? ["meta" as const] : []),
];
export const HAS_TRACKERS = TRACKERS.length > 0;

const KEY = "clupai-consent";
const DAY = 24 * 60 * 60 * 1000;

export function parseStored(raw: string | null, now: number, trackers: readonly string[]): Choice | null
{
  if (raw === null) {
    return null;
  }
  try {
    const record = JSON.parse(raw);
    if (!record || typeof record !== "object" || record.v !== 1) {
      return null;
    }
    const { choice, scope, at } = record;
    if (choice !== "yes" && choice !== "no") {
      return null;
    }
    if (!Array.isArray(scope) || !scope.every((item) => typeof item === "string")) {
      return null;
    }
    if (!Number.isFinite(at) || now - at > 180 * DAY || at - now > DAY) {
      return null;
    }
    // A yes only covers the trackers we asked about.
    return choice === "no" || trackers.every((tracker) => scope.includes(tracker)) ? choice : null;
  } catch {
    return null;
  }
}

function readChoice()
{
  try {
    return parseStored(window.localStorage.getItem(KEY), Date.now(), TRACKERS);
  } catch {
    return null;
  }
}

const serverState: ConsentState = { choice: null, open: false };
const listeners = new Set<() => void>();
let state: ConsentState | undefined;
let started = false;
let disabledGA = false;
// True while the answer on this page could not be saved, so storage says something else.
let unsaved = false;

export function getServerState(): ConsentState
{
  return serverState;
}

export function getState(): ConsentState
{
  if (!HAS_TRACKERS || typeof window === "undefined") {
    return serverState;
  }
  if (!state) {
    const choice = readChoice();
    state = { choice, open: choice === null };
  }
  return state;
}

function update(next: ConsentState)
{
  if (state?.choice === next.choice && state.open === next.open) {
    return;
  }
  state = next;
  for (const onChange of listeners) {
    onChange();
  }
}

// Brings this page in line with the stored answer: another tab changed it, or it ran out.
function recheck()
{
  if (unsaved) {
    return;
  }
  const current = getState();
  const next = readChoice();
  if (next === current.choice) {
    return;
  }
  if (next !== "yes" && started) {
    stopTrackers();
    window.location.reload();
    return;
  }
  // An answer that ran out or was cleared is asked for again. One given in another tab closes the prompt.
  update({ choice: next, open: next === null });
}

function onStorage(event: StorageEvent)
{
  if (event.key === KEY || event.key === null) {
    recheck();
  }
}

// A page brought back by the Back button missed any storage event sent while it was away.
function onShow(event: PageTransitionEvent)
{
  if (event.persisted) {
    recheck();
  }
}

// A tab left open for months can outlive its answer.
function onVisible()
{
  if (document.visibilityState === "visible") {
    recheck();
  }
}

export function subscribe(onChange: () => void): () => void
{
  if (!HAS_TRACKERS || typeof window === "undefined") {
    return () => {};
  }
  if (listeners.size === 0) {
    // Cookies from before we asked, or from a yes that has run out, go until there is a yes.
    if (getState().choice !== "yes") {
      clearTrackerData();
    }
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onShow);
    document.addEventListener("visibilitychange", onVisible);
  }
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0) {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onShow);
      document.removeEventListener("visibilitychange", onVisible);
    }
  };
}

export function choose(choice: Choice): void
{
  if (!HAS_TRACKERS || typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ v: 1, choice, scope: [...TRACKERS], at: Date.now() }));
    unsaved = false;
  } catch {
    unsaved = true;
    if (choice === "no") {
      // A full store may still let us remove an old yes before reloading.
      try {
        window.localStorage.removeItem(KEY);
      } catch {
        // The choice still applies to this page when storage is blocked.
      }
    }
  }
  update({ choice, open: false });
  if (choice === "no") {
    const reload = started;
    // A no always clears the cookies, even when nothing started on this page.
    stopTrackers();
    if (reload) {
      window.location.reload();
    }
  }
}

export function openPrompt(): void
{
  if (HAS_TRACKERS && typeof window !== "undefined") {
    update({ ...getState(), open: true });
  }
}

export function closePrompt(): void
{
  if (HAS_TRACKERS && typeof window !== "undefined") {
    update({ ...getState(), open: false });
  }
}

function loadScript(id: string, src: string)
{
  const script = document.createElement("script");
  script.async = true;
  script.id = id;
  script.src = src;
  document.head.appendChild(script);
}

function startGA()
{
  // A first no disables GA without reloading. Only undo our own flag on a later yes.
  if (disabledGA) {
    delete window[`ga-disable-${GA_ID}`];
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function()
  {
    // gtag.js ignores arrays: it needs the real arguments object, so no rest parameter here.
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  loadScript("ga-script", `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
}

function startMeta()
{
  if (!window.fbq) {
    const fbq = function()
    {
      // Same queue as Meta's own snippet, which stores the arguments object until its script loads.
      const args = arguments;
      if (fbq.callMethod) {
        Reflect.apply(fbq.callMethod, fbq, args);
      } else {
        fbq.queue.push(args);
      }
    } as Pixel;
    window.fbq = fbq;
    window._fbq = window._fbq || fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    loadScript("meta-pixel-script", "https://connect.facebook.net/en_US/fbevents.js");
  }
  // Without this the pixel also reports button clicks with their text, and the check's buttons are answers.
  window.fbq("set", "autoConfig", false, PIXEL_ID);
  window.fbq("init", PIXEL_ID);
  window.fbq("track", "PageView");
}

export function startTrackers(): void
{
  if (!HAS_TRACKERS || started || getState().choice !== "yes") {
    return;
  }
  started = true;
  if (TRACKERS.includes("ga")) {
    startGA();
  }
  if (TRACKERS.includes("meta")) {
    startMeta();
  }
}

function stopTrackers()
{
  try {
    if (GA_ID && !window[`ga-disable-${GA_ID}`]) {
      window[`ga-disable-${GA_ID}`] = true;
      disabledGA = true;
    }
    window.fbq?.("consent", "revoke");
  } catch {
    // A blocked tracker must not prevent cookie cleanup.
  }
  clearTrackerData();
}

function clearTrackerData()
{
  try {
    // Cookies can belong to this host alone or to a parent domain.
    const domains = [""];
    const labels = window.location.hostname.split(".");
    while (labels.length >= 2) {
      const domain = labels.join(".");
      domains.push(`; domain=${domain}`, `; domain=.${domain}`);
      labels.shift();
    }
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.trim().split("=")[0];
      if (/^(_ga|_gid|_gcl_|_fbp|_fbc)/.test(name)) {
        for (const domain of domains) {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
        }
      }
    }
  } catch {
    // Browsers can block access to cookies as well as local storage.
  }

  try {
    // The pixel also keeps the last outside referrer in local storage.
    window.localStorage.removeItem("lastExternalReferrer");
    window.localStorage.removeItem("lastExternalReferrerTime");
  } catch {
    // Nothing to remove when storage is blocked.
  }
}
