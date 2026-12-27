'use client';

import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { usePWAInstall } from './usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
  className?: string;
}

export function PWAInstallButton({ variant = 'compact', className = '' }: PWAInstallButtonProps) {
  const { locale } = useApp();
  const isKm = locale === 'km';
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      void install();
      return;
    }
    setShowGuide(true);
  };

  // In compact header/footer spots, show only when browser supports direct prompt or on iOS
  if (variant === 'compact' && !isInstallable && !isIOS) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'card'
            ? `ot-btn-primary inline-flex min-h-[44px] items-center gap-2 ${className}`
            : `osja-glass-control inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border-[#8B5CF6]/45 bg-[#8B5CF6]/18 px-3 text-xs font-semibold text-[#F5F5F7] whitespace-nowrap hover:border-[#A78BFA]/65 hover:bg-[#8B5CF6]/28 lg:h-9 ${className}`
        }
      >
        <Download className="h-3.5 w-3.5" />
        <span>
          {isInstallable
            ? isKm
              ? 'ដំឡើងកម្មវិធី'
              : 'Install App'
            : isIOS
              ? isKm
                ? 'ដំឡើងលើ iOS'
                : 'Install on iOS'
              : isKm
                ? 'របៀបដំឡើងលើទូរស័ព្ទ'
                : 'Install Guide'}
        </span>
      </button>

      {showGuide && (
        <div
          onClick={() => setShowGuide(false)}
          className="fixed inset-0 z-[95] flex items-end justify-center bg-black/70 px-[max(1rem,env(safe-area-inset-left))] pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] pr-[max(1rem,env(safe-area-inset-right))] backdrop-blur-md sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={isKm ? 'ដំឡើង OSJA' : 'Install OSJA'}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="osja-glass-sheet w-full max-w-sm rounded-[24px] p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold text-[#F5F5F7]">
                {isIOS
                  ? isKm
                    ? 'ដំឡើង OSJA លើ iPhone / iPad'
                    : 'Install OSJA on iPhone / iPad'
                  : isKm
                    ? 'ដំឡើង OSJA លើ Android / Desktop'
                    : 'Install OSJA on Android / Desktop'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#9E9CAD] transition-colors hover:bg-white/10 hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#E5E7F2]/90">
                <ol className="space-y-2">
                  <li>
                    1. {isKm ? 'ចុចប៊ូតុង ' : 'Tap the '}
                    <span className="inline-flex items-center gap-1 font-semibold text-[#F5F5F7]">
                      <Share className="h-3.5 w-3.5 text-[#A78BFA]" />
                      {isKm ? 'Share' : 'Share'}
                    </span>
                    {isKm ? ' នៅលើ Safari។' : ' button in Safari.'}
                  </li>
                  <li>
                    2.{' '}
                    {isKm
                      ? 'អូសចុះក្រោម ហើយជ្រើសរើស Add to Home Screen។'
                      : 'Scroll down and tap Add to Home Screen.'}
                  </li>
                </ol>
                <p className="border-t border-white/10 pt-2.5 text-xs text-[#A9A7B8]">
                  {isKm
                    ? 'បើកពីអេក្រង់ដើម ដើម្បីទទួលបានរបៀបពេញអេក្រង់ និងរចនាបថ Liquid Glass ដោយស្វ័យប្រវត្តិ។'
                    : 'Launch from your Home Screen to automatically unlock full-screen Liquid Glass navigation.'}
                </p>
              </div>
            ) : (
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-[#E5E7F2]/90">
                <li>
                  1.{' '}
                  {isKm
                    ? 'បើកគេហទំព័រនេះនៅក្នុង Chrome ឬ Edge។'
                    : 'Open this site in Chrome or Edge.'}
                </li>
                <li>
                  2.{' '}
                  {isKm
                    ? 'ចុចម៉ឺនុយ (⋮) → Install app ឬ Add to Home screen។'
                    : 'Tap the browser menu (⋮) → Install app or Add to Home screen.'}
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="osja-glass-control mt-5 min-h-[44px] w-full rounded-xl text-sm font-medium text-[#F5F5F7]"
            >
              {isKm ? 'បិទ' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
