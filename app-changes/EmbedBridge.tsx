"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Pages that must open on the real site, not inside the portfolio.
const REAL_SITE_ONLY = /^\/(login|register|forgot-password|reset-password|checkout|dashboard|wallet|settings|admin)(\/|$)/;

export default function EmbedBridge() {
  const path = usePathname();
  const [framed, setFramed] = useState(false);

  useEffect(() => {
    if (window.self === window.top) return; // normal visit: do nothing
    setFramed(true);
    window.parent.postMessage("embed-ready", "*");

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || !REAL_SITE_ONLY.test(url.pathname)) return;
      event.preventDefault();
      event.stopPropagation();
      window.open(url.href, "_blank", "noopener");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!framed || !REAL_SITE_ONLY.test(path)) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2147483647, display: "grid", placeContent: "center", gap: 16, padding: 24, textAlign: "center", background: "#0a0a0a", color: "#fff" }}>
      <p>This part opens on the real site.</p>
      <a href={path} target="_blank" rel="noopener" style={{ background: "#fff", color: "#0a0a0a", padding: "14px 22px", fontWeight: 700 }}>
        Continue on the real site
      </a>
    </div>
  );
}
