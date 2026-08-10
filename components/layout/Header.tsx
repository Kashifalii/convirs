'use client';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import Image from 'next/image';
import logo from '@/public/images/logo.png';

export function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="/"
      className={`inline-flex items-center gap-2 text-xl font-bold tracking-tight ${dark ? 'text-navy-900' : 'text-white'}`}
      aria-label="Convirs home"
    >
      <Image src={logo} alt="Convirs Logo" width={18} height={18} priority />
      <span>
        CONVIRS<span className="text-amber-500">.</span>
      </span>
    </a>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-30 px-5 pt-4 sm:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-navy-950/90 px-5 py-2.5 shadow-glow backdrop-blur">
          <Brand />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1.5 text-[10px] font-extrabold text-navy-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/50"
            aria-label="Open navigation menu"
          >
            MENU <Menu size={12} />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
