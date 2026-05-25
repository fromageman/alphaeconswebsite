"use client";

import { useEffect } from "react";

export function NavScroll() {
  useEffect(() => {
    const nav = document.getElementById("topnav");
    if (!nav) return;

    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
