'use client';

import Image from 'next/image';
import { HeartHandshake, ShieldCheck } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';

export function SupportPageClient() {
  const { t } = useApp();

  return (
    <main className="mx-auto max-w-[760px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#C4B5FD]">
          <HeartHandshake className="h-7 w-7" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#A78BFA]">OSJA</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">{t.support.title}</h1>
        <h2 className="mt-4 text-xl font-semibold text-[#E5E7F2]">{t.support.heading}</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#92909F]">{t.support.body}</p>
      </div>

      <section className="ot-card mx-auto mt-9 max-w-[440px] p-5 text-center sm:p-7">
        <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#E5E7F2]">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#E51B23]/10 text-[#F87171]">៛</span>
          {t.support.scan}
        </div>
        <div className="mx-auto mt-5 w-full max-w-[330px] rounded-2xl border border-[#262230] bg-white p-3 shadow-[0_12px_40px_rgba(0,0,0,0.22)]">
          <Image
            src="/images/aba-khqr.png"
            alt="ABA KHQR payment code for supporting OSJA"
            width={520}
            height={520}
            priority
            className="h-auto w-full"
            unoptimized
          />
        </div>
        <p className="mt-4 text-sm font-semibold text-[#E5E7F2]">{t.support.recipient}</p>
        <p className="mt-2 text-xs leading-6 text-[#92909F]">{t.support.note}</p>
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#262230] bg-[#111018] p-3 text-left">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
          <p className="text-xs leading-5 text-[#92909F]">{t.support.thanks}</p>
        </div>
      </section>

      <p className="mt-6 text-center text-xs text-[#6F6C7D]">Optional support · No account required · No interruptions</p>
    </main>
  );
}
