import React from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
// import Banner from "./src/components/banners/ceasefire";
import './gatsby-browser.css'
import '@fontsource/fira-code/400.css';
import '@fontsource/fira-code/700.css';

let hashObserver;

function scrollToHash() {
  hashObserver?.disconnect();
  hashObserver = undefined;

  const hash = window.location.hash;
  if (!hash || hash === '#') return;

  let targetId;
  try {
    targetId = decodeURIComponent(hash.slice(1));
  } catch {
    return;
  }

  const scrollWhenReady = () => {
    if (window.location.hash !== hash) return true;

    const target = document.getElementById(targetId);
    if (!target) return false;

    window.requestAnimationFrame(() => {
      if (window.location.hash === hash && target.isConnected) {
        target.scrollIntoView();
      }
    });
    return true;
  };

  if (scrollWhenReady()) return;

  const observer = new MutationObserver(() => {
    if (scrollWhenReady()) {
      observer.disconnect();
      if (hashObserver === observer) hashObserver = undefined;
    }
  });
  hashObserver = observer;
  observer.observe(document.body, { childList: true, subtree: true });
}

let maxSeenPercent = 0;
let depthPath = "/";

function sendGaEvent(name, params) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

function applySelfLabel() {
  if (typeof window === "undefined" || process.env.NODE_ENV !== "production") return;
  let label;
  try {
    label = localStorage.getItem("mazen-self-device");
  } catch {
    return;
  }
  if (!label || typeof window.gtag !== "function") return;
  window.gtag("set", "user_properties", { device_label: label });
}

function registerGaEvents() {
  if (typeof window === "undefined" || process.env.NODE_ENV !== "production") return;
  depthPath = window.location.pathname;

  window.addEventListener(
    "scroll",
    () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.floor((window.scrollY / scrollable) * 100);
      for (const t of [25, 50, 75, 100]) {
        if (pct >= t && maxSeenPercent < t) {
          maxSeenPercent = t;
          sendGaEvent("scroll_depth", { percent: t, path: depthPath });
        }
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "click",
    (e) => {
      const anchor = e.target && e.target.closest ? e.target.closest("a") : null;
      if (!anchor || !anchor.href) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("mailto:")) sendGaEvent("contact_click", { method: "email" });
      else if (/\.pdf(\?|$)/i.test(href))
        sendGaEvent("resume_download", { file: href.split("/").pop() });
      else if (/^https?:\/\//.test(href) && anchor.host !== window.location.host)
        sendGaEvent("external_link_click", { out_url: anchor.href, out_host: anchor.host });
    },
    true
  );
}

export const onInitialClientRender = () => {
  applySelfLabel();
  registerGaEvents();
  scrollToHash();
};

export const onRouteUpdate = () => {
  if (typeof window !== "undefined") {
    maxSeenPercent = 0;
    depthPath = window.location.pathname;
    applySelfLabel();
  }
  scrollToHash();
};

export const wrapPageElement = ({ element, props }) => {
  const pathname = props?.path
  const isBlogPage =
    pathname?.startsWith('/blog') && pathname !== '/blog';

  return (
    <>
      {/* <Banner /> */}
      <div className={isBlogPage ? 'markdown' : ''}>
        {element}
      </div>
      <SpeedInsights />
      <Analytics />
    </>
  );
};
