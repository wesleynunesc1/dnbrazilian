"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const DESKTOP_QUERY = "(min-width: 768px) and (pointer: fine)";

function subscribeDesktop(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Retorna true apenas em desktop com ponteiro fino e sem prefers-reduced-motion.
 * Evita parallax e efeito magnético em dispositivos móveis ou sensíveis a movimento.
 */
export function useDesktopMotion(): boolean {
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerSnapshot
  );
  const prefersReduced = useReducedMotion();
  return isDesktop && !prefersReduced;
}
