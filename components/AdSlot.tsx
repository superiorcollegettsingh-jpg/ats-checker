"use client";

import { useEffect, useRef } from "react";

interface AdSlotProps {
  slotId: string;
  className?: string;
  label?: string;
}

/**
 * Wraps a Google AdSense unit. Set NEXT_PUBLIC_ADSENSE_CLIENT_ID in your
 * env to activate — otherwise this renders a labeled placeholder so the
 * layout is easy to preview before your AdSense account is approved.
 */
export default function AdSlot({ slotId, className = "", label = "Advertisement" }: AdSlotProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!clientId) return;
    try {
      // @ts-expect-error injected by the AdSense script
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blocker or script not yet loaded — fail silently.
    }
  }, [clientId]);

  if (!clientId) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg border border-dashed border-black/10 bg-black/[0.02] py-8 font-mono text-xs uppercase tracking-widest text-slate-soft ${className}`}
      >
        {label} slot
      </div>
    );
  }

  return (
    <ins
      ref={ref}
      className={`adsbygoogle block ${className}`}
      style={{ display: "block" }}
      data-ad-client={clientId}
      data-ad-slot={slotId}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
