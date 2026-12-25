"use client";

import { useCallback } from "react";
import { SITE_CONFIG } from "@/lib/site";

export function SelectTankerButton({
  liters,
  label,
}: {
  liters: "5000" | "10000";
  label: string;
}) {
  const handleClick = useCallback(() => {
    window.dispatchEvent(new CustomEvent("kws:select-liters", { detail: liters }));
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => {
      document.getElementById("booking-name")?.focus({ preventScroll: true });
    }, 380);
  }, [liters]);

  return (
    <button type="button" className="btn btn--ghost" onClick={handleClick}>
      {label}
    </button>
  );
}

export function HeroCallLink() {
  return (
    <a href={SITE_CONFIG.phones[0].href} className="btn btn--clear">
      Call dispatch
    </a>
  );
}
