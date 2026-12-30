import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";

const KEY = "maz...ice";

export default function SelfPage() {
  const [label, setLabel] = useState(null);

  useEffect(() => {
    const device = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "phone" : "laptop";
    const value = `self/${device}`;
    try {
      localStorage.setItem(KEY, value);
    } catch {
      return;
    }
    setLabel(value);
    if (typeof window.gtag === "function") {
      window.gtag("event", "self_label", { device, action: "set" });
    }
  }, []);

  const clear = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // storage unavailable; nothing to clear
    }
    setLabel(null);
    if (typeof window.gtag === "function") {
      window.gtag("event", "self_label", { action: "clear" });
    }
  };

  return (
    <main
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: 560,
        margin: "0 auto",
        padding: "4rem 1.5rem",
        lineHeight: 1.6,
      }}
    >
      <Helmet>
        <meta name="robots" content="noindex" />
        <title>Analytics self-label · Mazen Emam</title>
      </Helmet>
      <h1>Device label {label ? "set" : "removed"}</h1>
      {label ? (
        <p>
          Visits from this browser will be counted as <strong>{label}</strong> in my
          analytics. Normal visits — typing the address, bookmarks — all still work.
        </p>
      ) : (
        <p>Label removed. This browser counts as a regular visitor again.</p>
      )}
      {label ? (
        <button type="button" onClick={clear}>Remove label</button>
      ) : (
        <button type="button" onClick={() => window.location.reload()}>
          Set label again
        </button>
      )}
    </main>
  );
}
