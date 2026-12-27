'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '@/components/providers/AppProvider';
import { PWAInstallButton } from '@/components/common/PWAInstallButton';
import { BrandLogo } from '@/components/common/BrandLogo';

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t, setCommandOpen, displayMode } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: '/tools', label: t.nav.allTools },
    { href: '/categories', label: t.nav.categories },
    { href: '/favorites', label: t.nav.favorites },
    { href: '/recent', label: t.nav.recent },
    { href: '/settings', label: t.nav.settings },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  const floatingDesktopGlass = displayMode.effectiveGlass;

  return (
    <header
      className={`sticky top-0 z-50 pt-[env(safe-area-inset-top)] ${
        floatingDesktopGlass ? 'lg:px-4 lg:pt-3' : ''
      }`}
    >
      <div
        className={`osja-glass-header h-16 w-full ${
          floatingDesktopGlass ? 'osja-glass-header-floating' : ''
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-3 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:px-6 lg:gap-6 lg:px-8">
          {/* Zone 1: Brand mark & metallic wordmark */}
          <Link
            href="/"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-[15px] font-bold tracking-tight whitespace-nowrap"
          >
            <BrandLogo
              size={32}
              priority
              className="transition-transform duration-200 group-hover:scale-105 group-hover:ring-[#A78BFA]/45"
            />
            <span className="ot-metallic-text">{t.brand}</span>
          </Link>

          {/* Zone 2: Single-line navigation links */}
          <nav aria-label="Primary" className="hidden min-w-0 items-center gap-5 lg:flex xl:gap-7">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap shrink-0 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    active ? 'text-[#FFFFFF]' : 'text-[#9E9CAD] hover:text-[#F5F5F7]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] shadow-[0_0_10px_rgba(139,92,246,0.7)] ${
                        floatingDesktopGlass ? '-bottom-[11px] h-[2px]' : '-bottom-[17px] h-[2px]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Search, install & language switch */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label={t.nav.searchShortcut}
              className="osja-glass-control inline-flex h-10 min-w-[40px] items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium text-[#B8B6C6] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 lg:h-9"
            >
              <Search className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span className="hidden sm:inline">{t.nav.searchShortcut}</span>
              <kbd className="hidden rounded border border-white/10 bg-black/30 px-1.5 py-0.5 font-mono text-[10px] text-[#B8B6C6] lg:inline">
                Ctrl K
              </kbd>
            </button>

            <PWAInstallButton variant="compact" className="hidden xl:inline-flex" />

            <button
              type="button"
              onClick={() => setLocale(locale === 'en' ? 'km' : 'en')}
              aria-label={locale === 'en' ? 'Switch language to Khmer' : 'Switch language to English'}
              className="osja-glass-control inline-flex h-10 min-w-[40px] items-center justify-center rounded-xl px-3 text-xs font-semibold text-[#E5E7F2] hover:text-[#FFFFFF] whitespace-nowrap shrink-0 lg:h-9"
            >
              {locale === 'en' ? 'ខ្មែរ' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="osja-glass-control inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#E5E7F2] hover:text-[#FFFFFF] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-3 mt-2 overflow-hidden rounded-2xl p-2 osja-glass-sheet lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'osja-glass-pill-active text-[#FFFFFF]'
                      : 'border border-transparent text-[#B8B6C6] hover:bg-white/[0.06] hover:text-[#F5F5F7]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 px-3.5 pt-3 pb-1 text-xs text-[#A9A7B8]">
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[32px] items-center hover:text-[#F5F5F7]"
                >
                  {t.nav.about}
                </Link>
                <Link
                  href="/changelog"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[32px] items-center hover:text-[#F5F5F7]"
                >
                  {t.nav.changelog}
                </Link>
                <Link
                  href="/privacy"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[32px] items-center hover:text-[#F5F5F7]"
                >
                  {t.nav.privacy}
                </Link>
              </div>
              <PWAInstallButton variant="card" className="mt-2 w-full justify-center" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
