import React from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
// import Banner from "./src/components/banners/ceasefire";

const { siteUrl } = require("./content/settings.json").siteMetadata;

// One canonical link per page (home + blog articles) — prevents duplicate-URL dilution in Google.
export const onRenderBody = ({ setHeadComponents, pathname }) => {
  const path = pathname === "/" ? "/" : String(pathname || "/").replace(/\/+$/, "");
  setHeadComponents([
    <link key="canonical" rel="canonical" href={`${siteUrl}${path}`} />,
  ]);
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
