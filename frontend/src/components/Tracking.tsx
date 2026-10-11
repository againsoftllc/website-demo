"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import { setTrackingConfig, setTrackingUser, track, type TrackingConfig } from "@/lib/tracking";

/** links that count as a Meta "Contact": a call, WhatsApp or Messenger */
const CONTACT = /^(tel:|https?:\/\/(wa\.me|api\.whatsapp\.com|m\.me|(www\.)?messenger\.com)\b)/i;

/** Loads this site's marketing tags (admin: Workspace → Plugins → Marketing Tracking) and sends page views. */
export default function Tracking() {
  const [config, setConfig] = useState<TrackingConfig | null>(null);
  const path = usePathname();
  const { user } = useAuth();

  useEffect(() => {
    let live = true;
    fetch("/api/v1/storefront/tracking")
      .then((r) => (r.ok ? r.json() : { data: { enabled: false } }))
      .then((j: { data: TrackingConfig }) => j.data)
      .catch((): TrackingConfig => ({ enabled: false }))
      .then((c) => {
        setTrackingConfig(c);
        if (live) setConfig(c);
      });
    return () => { live = false; };
  }, []);

  useEffect(() => {
    setTrackingUser(user ? { email: user.email, name: user.name } : null);
  }, [user]);

  // one page view per page, including the first (the Pixel snippet's own PageView is left out so this one carries an event id)
  useEffect(() => {
    if (config?.enabled) track("PageView");
  }, [path, config]);

  useEffect(() => {
    if (!config?.enabled) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (a && CONTACT.test(a.getAttribute("href") ?? "")) track("Contact");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [config]);

  return null;
}
