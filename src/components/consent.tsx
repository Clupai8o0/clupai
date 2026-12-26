"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import {
  type ConsentState, HAS_TRACKERS, TRACKERS, choose, closePrompt, getServerState, getState,
  openPrompt, startTrackers, subscribe,
} from "@/lib/consent";

function promptCopy()
{
  if (TRACKERS.length === 2) {
    return {
      heading: "OK to use Google Analytics and the Meta pixel?",
      body: "They set cookies so we can see which pages get read and how our ads do.",
    };
  }
  if (TRACKERS.includes("ga")) {
    return {
      heading: "OK to use Google Analytics?",
      body: "It sets cookies so we can see which pages get read.",
    };
  }
  return {
    heading: "OK to use the Meta pixel?",
    body: "It sets a cookie so we can see how our ads do.",
  };
}

export function useConsent(): ConsentState
{
  return useSyncExternalStore(subscribe, getState, getServerState);
}

// The button that opened the prompt, so focus can go back to it. Null when the prompt opened on its own.
let opener: HTMLElement | null = null;

function openFrom(button: HTMLElement)
{
  opener = button;
  openPrompt();
  // Already open on its own: nothing renders again, so move focus here.
  document.getElementById("consent-h")?.focus();
}

export function CookiesLink()
{
  if (!HAS_TRACKERS) {
    return null;
  }
  return (
    <button type="button" className="site-ft-cookies" data-consent-open onClick={(e) => openFrom(e.currentTarget)}>
      Cookies
    </button>
  );
}

export default function Consent()
{
  const { choice, open, byDefault } = useConsent();
  const title = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLElement>(null);

  useEffect(() => {
    if (choice === "yes" || byDefault) {
      startTrackers();
    }
  }, [choice, byDefault]);

  // The check moves its answers clear of the prompt (start.css), so it needs the height.
  useLayoutEffect(() => {
    const el = card.current;
    if (!open || !el) {
      return;
    }
    const root = document.documentElement;
    const publish = () => root.style.setProperty("--consent-h", `${el.offsetHeight}px`);
    publish();
    const watcher = new ResizeObserver(publish);
    watcher.observe(el);
    return () => {
      watcher.disconnect();
      root.style.removeProperty("--consent-h");
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    // Leave focus alone when the prompt opens on its own.
    if (opener) {
      title.current?.focus();
    }
    const onKey = (e: KeyboardEvent) => {
      // The phone menu covers the prompt (globals.css) and takes Escape for itself.
      if (e.key === "Escape" && !document.querySelector(".nav-sheet")) {
        closePrompt();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (opener?.isConnected) {
        opener.focus();
      }
      opener = null;
    };
  }, [open]);

  if (!open) {
    return null;
  }
  const kicker = choice ? `Cookies · you said ${choice}` : byDefault ? "Cookies · on until you say no" : "Cookies";
  const { heading, body } = promptCopy();
  return (
    <aside className="consent" aria-labelledby="consent-h" ref={card}>
      <p className="consent-k">{kicker}</p>
      <h2 id="consent-h" className="consent-h" tabIndex={-1} ref={title}>{heading}</h2>
      <p className="consent-p">
        <span className="consent-why">{body}</span>
        <span className="consent-more"> Say no and the site works exactly the same. Change your mind any time under Cookies in the footer.</span>{" "}
        <Link href="/privacy#cookies-analytics">What we collect</Link>
      </p>
      <div className="consent-a">
        <button type="button" data-consent="no" onClick={() => choose("no")}>No thanks</button>
        <button type="button" data-consent="yes" onClick={() => choose("yes")}>Yes, OK</button>
      </div>
    </aside>
  );
}
