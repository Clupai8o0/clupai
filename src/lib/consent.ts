// Cookie consent for Google Analytics and the Meta pixel.
// Visitors from the places in consent-region.ts are asked, and nothing loads until they say yes.
// Everyone else is not asked: the trackers run until they say no under Cookies in the footer.
// Only client components import this file. Nothing here touches the browser at module load.
// The privacy policy describes this behaviour: change src/app/privacy/page.tsx in the same commit.

export type Choice = "yes" | "no";
export type Tracker = "ga" | "meta";
// byDefault: no answer is stored and this visitor doesn't have to be asked, so the trackers run until a no.
export type ConsentState = { choice: Choice | null; open: boolean; byDefault: boolean };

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

// True when this browser holds a no, even one that has run out, or when we can't read what it holds.
function refusedBefore()
{
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw !== null && JSON.parse(raw)?.choice === "no";
  } catch {
    return true;
  }
}

const serverState: ConsentState = { choice: null, open: false, byDefault: false };
const listeners = new Set<() => void>();
let state: ConsentState | undefined;
// Whether this visitor has to be asked. Unknown until /api/region answers.
let region: "ask" | "free" | undefined;
let lookup: Promise<void> | undefined;
let started = false;
// True while trackers that started on this page are switched off without a reload.
let paused = false;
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
    state = choice === null ? withoutAnswer(false) : { choice, open: false, byDefault: false };
  }
  return state;
}

// The state for a visitor with no stored answer. Until the region is known nothing shows and nothing loads.
function withoutAnswer(open: boolean): ConsentState
{
  if (region === undefined) {
    return { choice: null, open, byDefault: false };
  }
  // Someone who said no before is asked again, wherever they are, instead of being switched back on.
  const ask = region === "ask" || refusedBefore();
  return { choice: null, open: ask || open, byDefault: !ask };
}

function update(next: ConsentState)
{
  if (state?.choice === next.choice && state.open === next.open && state.byDefault === next.byDefault) {
    return;
  }
  state = next;
  for (const onChange of listeners) {
    onChange();
  }
}

// Asks our server whether this visitor has to be asked. A failed or slow lookup counts as "ask".
function findRegion()
{
  if (region !== undefined || lookup) {
    return;
  }
  // A timer of our own, because older browsers have no AbortSignal.timeout.
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 5000);
  lookup = fetch("/api/region", { cache: "no-store", signal: controller.signal })
    .then((response) => (response.ok ? response.json() : null))
    .then((body) => body?.ask === false, () => false)
    .then((free) => {
      window.clearTimeout(timer);
      region = free ? "free" : "ask";
      const current = getState();
      // An answer given while we waited stands.
      if (current.choice !== null) {
        return;
      }
      const next = withoutAnswer(current.open);
      if (!next.byDefault) {
        // Cookies from before we asked, or from a yes that has run out, go until there is a yes.
        clearTrackerData();
      }
      update(next);
    });
}

// Brings this page in line with the stored answer: another tab changed it, or it ran out.
function recheck()
{
  if (unsaved) {
    return;
  }
  const current = getState();
  const next = readChoice();
  // Nothing new is stored, but a tab running by default now finds an old no, or can't read storage: it has to ask.
  const mustAsk = next === null && current.byDefault && refusedBefore();
  if (next === current.choice && !mustAsk) {
    return;
  }
  // An answer given in another tab closes the prompt.
  const target = next === null ? withoutAnswer(false) : { choice: next, open: false, byDefault: false };
  if (started && next !== "yes" && !target.byDefault) {
    stopTrackers();
    window.location.reload();
    return;
  }
  update(target);
  if (next === null) {
    // An answer that ran out or was cleared: a visitor we have to ask is asked again.
    findRegion();
  }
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
    const { choice } = getState();
    if (choice === "no") {
      clearTrackerData();
    } else if (choice === null) {
      findRegion();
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
  update({ choice, open: false, byDefault: false });
  if (choice === "no") {
    // A no we could not save is forgotten by a reload, which would switch a visitor we don't ask back on.
    // The region is unknown for someone who arrived with a yes, so only a known "ask" reloads.
    const reload = started && !(unsaved && region !== "ask");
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
  const { choice, byDefault } = getState();
  if (!HAS_TRACKERS || (choice !== "yes" && !byDefault)) {
    return;
  }
  if (started) {
    resumeTrackers();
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

// A no that could not be saved stops the trackers without a reload. A yes after it switches them back on.
function resumeTrackers()
{
  if (!paused) {
    return;
  }
  paused = false;
  try {
    if (disabledGA) {
      delete window[`ga-disable-${GA_ID}`];
      disabledGA = false;
    }
    window.fbq?.("consent", "grant");
  } catch {
    // A blocked tracker has nothing to resume.
  }
}

function stopTrackers()
{
  paused = started;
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
