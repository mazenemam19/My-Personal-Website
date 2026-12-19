import React from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
// import Banner from "./src/components/banners/ceasefire";
import './gatsby-browser.css'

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

export const onInitialClientRender = scrollToHash;
export const onRouteUpdate = scrollToHash;

export const wrapPageElement = ({ element, props }) => {
  const pathname = props?.path
  const isBlogPage =
    pathname?.startsWith('/blog') && pathname !== '/blog';
  console.log('isBlogPage', isBlogPage)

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
