'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Grid2X2, Heart, LayoutGrid, Search, Settings } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '@/components/providers/AppProvider';

export function StandaloneDock() {
  const pathname = usePathname();
  const { t, setCommandOpen, displayMode } = useApp();

  const shouldShow = displayMode.effectiveGlass && !displayMode.keyboardOpen;

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  const items = [
    { key: 'tools', href: '/tools', label: t.nav.allTools, icon: LayoutGrid },
    { key: 'categories', href: '/categories', label: t.nav.categories, icon: Grid2X2 },
    { key: 'search', href: null, label: t.nav.searchShortcut, icon: Search },
    { key: 'favorites', href: '/favorites', label: t.nav.favorites, icon: Heart },
    { key: 'settings', href: '/settings', label: t.nav.settings, icon: Settings },
  ] as const;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.nav
          aria-label="Quick navigation"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-[max(0.75rem,env(safe-area-inset-left))] pb-[max(0.625rem,env(safe-area-inset-bottom))] pr-[max(0.75rem,env(safe-area-inset-right))] lg:hidden"
        >
          <div className="osja-glass-bar mx-auto grid h-14 max-w-md grid-cols-5 items-center rounded-[22px] px-1.5">
            {items.map((item) => {
              const Icon = item.icon;
              if (item.href === null) {
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setCommandOpen(true)}
                    aria-label={item.label}
                    className="relative flex h-12 min-w-[44px] flex-col items-center justify-center rounded-[16px] px-0.5 text-[#E5E7F2] transition-colors active:scale-95"
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0 text-[#A78BFA]" strokeWidth={2} />
                    <span className="mt-0.5 max-w-full truncate px-0.5 pb-[1px] text-[10px] font-medium leading-[1.2] tracking-tight text-[#C7C5D4]">
                      {item.label}
                    </span>
                  </button>
                );
              }

              const active = isActive(item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex h-12 min-w-[44px] flex-col items-center justify-center rounded-[16px] px-0.5 transition-colors active:scale-95 ${
                    active ? 'text-[#FFFFFF]' : 'text-[#A9A7B8] hover:text-[#F5F5F7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="osja-dock-active"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="osja-glass-pill-active absolute inset-0 rounded-[16px]"
                    />
                  )}
                  <Icon
                    className="relative z-10 h-[18px] w-[18px] shrink-0"
                    strokeWidth={active ? 2.2 : 1.85}
                  />
                  <span className="relative z-10 mt-0.5 max-w-full truncate px-0.5 pb-[1px] text-[10px] font-medium leading-[1.2] tracking-tight">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
