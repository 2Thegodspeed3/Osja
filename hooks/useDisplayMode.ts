'use client';

import { useEffect, useState } from 'react';
import type { GlassExperience } from '@/types/tool';

export interface DisplayModeState {
  isStandalone: boolean;
  isIOS: boolean;
  prefersReducedTransparency: boolean;
  keyboardOpen: boolean;
  effectiveGlass: boolean;
}

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    nav.standalone === true
  );
}

function detectIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isClassicIOS = /iPhone|iPad|iPod/i.test(ua);
  const isIPadOS = window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
  return isClassicIOS || isIPadOS;
}

export function useDisplayMode(glassExperience: GlassExperience): DisplayModeState {
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [prefersReducedTransparency, setPrefersReducedTransparency] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const standaloneQuery = window.matchMedia('(display-mode: standalone)');
    const transparencyQuery = window.matchMedia('(prefers-reduced-transparency: reduce)');

    const sync = () => {
      setIsStandalone(detectStandalone());
      setIsIOS(detectIOS());
      setPrefersReducedTransparency(transparencyQuery.matches);
    };

    const frame = window.requestAnimationFrame(sync);

    standaloneQuery.addEventListener?.('change', sync);
    transparencyQuery.addEventListener?.('change', sync);

    const vv = window.visualViewport;
    const handleViewportResize = () => {
      if (!vv) return;
      const focused = document.activeElement;
      const isTextInput =
        focused instanceof HTMLInputElement ||
        focused instanceof HTMLTextAreaElement ||
        (focused instanceof HTMLElement && focused.isContentEditable);
      const heightRatio = vv.height / window.innerHeight;
      setKeyboardOpen(isTextInput && heightRatio < 0.78);
    };

    vv?.addEventListener('resize', handleViewportResize);
    window.addEventListener('focusout', handleViewportResize);

    return () => {
      window.cancelAnimationFrame(frame);
      standaloneQuery.removeEventListener?.('change', sync);
      transparencyQuery.removeEventListener?.('change', sync);
      vv?.removeEventListener('resize', handleViewportResize);
      window.removeEventListener('focusout', handleViewportResize);
    };
  }, []);

  const effectiveGlass =
    !prefersReducedTransparency &&
    (glassExperience === 'on' || (glassExperience === 'auto' && isStandalone));

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.standalone = isStandalone ? 'true' : 'false';
    root.dataset.ios = isIOS ? 'true' : 'false';
    root.dataset.glass =
      prefersReducedTransparency || glassExperience === 'off'
        ? 'off'
        : effectiveGlass
          ? 'on'
          : 'subtle';
  }, [isStandalone, isIOS, prefersReducedTransparency, glassExperience, effectiveGlass]);

  return {
    isStandalone,
    isIOS,
    prefersReducedTransparency,
    keyboardOpen,
    effectiveGlass,
  };
}
