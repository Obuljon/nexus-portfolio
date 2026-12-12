"use client";

import { useSyncExternalStore } from "react";

export type QualityPreset = "low" | "medium" | "high";

export const QUALITY_PRESETS: Record<QualityPreset, { detail: number; particles: number; dpr: number }> = {
  low: { detail: 3, particles: 14, dpr: 1 },
  medium: { detail: 4, particles: 28, dpr: 1 },
  high: { detail: 5, particles: 42, dpr: 1.25 },
};

function getDeviceQuality(): QualityPreset {
  const device = navigator as Navigator & { deviceMemory?: number };
  const cores = device.hardwareConcurrency || 4;
  const memory = device.deviceMemory || 4;
  const compact = window.matchMedia("(max-width: 680px)").matches || window.matchMedia("(pointer: coarse)").matches;
  if (compact || cores <= 4 || memory <= 4) return "low";
  if (cores >= 12 && memory >= 12) return "high";
  return "medium";
}

function subscribeToResize(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

export function useDeviceQuality(): QualityPreset {
  return useSyncExternalStore(subscribeToResize, getDeviceQuality, () => "medium");
}

export function useDocumentVisible(): boolean {
  return useSyncExternalStore(
    (callback) => {
      document.addEventListener("visibilitychange", callback);
      return () => document.removeEventListener("visibilitychange", callback);
    },
    () => document.visibilityState === "visible",
    () => true,
  );
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (callback) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

let webglSupport: boolean | null = null;

export function canUseWebGL(): boolean {
  if (typeof document === "undefined") return false;
  if (webglSupport !== null) return webglSupport;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2") || canvas.getContext("webgl");
  webglSupport = Boolean(context);
  (context as WebGLRenderingContext | null)?.getExtension("WEBGL_lose_context")?.loseContext();
  return webglSupport;
}
