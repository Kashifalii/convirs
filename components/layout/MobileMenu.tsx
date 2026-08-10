'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import { bookingUrl, contactItems, navLinks } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Brand } from './Header';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', closeOnEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-navy-950/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            onMouseDown={(event) => event.stopPropagation()}
            initial={{ x: reduceMotion ? 0 : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: reduceMotion ? 0 : '100%' }}
            transition={{
              duration: reduceMotion ? 0.01 : 0.38,
              ease: 'easeOut',
            }}
            className="relative ml-auto min-h-screen w-auto overflow-hidden overflow-y-scroll bg-white px-10 py-10 text-ink-900 sm:max-w-2xl sm:px-14 sm:py-12"
          >
            <div
              aria-hidden
              className="absolute -left-28 -top-24 size-[25rem] rotate-[-14deg] rounded-[46%] bg-cream-100 sm:size-[31rem]"
            />
            <div className="relative flex items-center justify-between">
              <Brand dark />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="grid size-10 place-items-center rounded-full bg-navy-900 text-white shadow-soft focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
              >
                <X size={24} />
              </button>
            </div>
            <p className="relative mt-8 max-w-xl text-[14px] leading-[1.62] tracking-[-0.03em] text-stone-600 sm:mt-10 sm:text-[18px]">
              Our mission at Convirs is to proclaim God&apos;s Kingdom through
              the work that we do. That means showing up with integrity,
              delivering real results, and treating every client&apos;s business
              like it matters, because it does. We believe Christ is Lord over
              all of life, and that includes how we run this business.
            </p>
            <hr className="relative my-8 border-stone-300 sm:my-10" />
            <nav className="relative" aria-label="Primary navigation">
              <ul>
                {navLinks.map((item) => (
                  <li
                    key={item.label}
                    className="border-b border-stone-300 last:border-0"
                  >
                    <div className="flex items-center justify-between py-5">
                      <a
                        href={item.href}
                        onClick={onClose}
                        className="text-[18px] font-medium tracking-[-0.03em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                      >
                        {item.label}
                      </a>
                      {item.children && (
                        <button
                          type="button"
                          aria-label={`Expand ${item.label}`}
                          aria-expanded={expanded === item.label}
                          onClick={() =>
                            setExpanded(
                              expanded === item.label ? null : item.label,
                            )
                          }
                          className="p-1 text-navy-900"
                        >
                          <ChevronDown
                            size={24}
                            className={`transition-transform ${expanded === item.label ? 'rotate-180' : '-rotate-90'}`}
                          />
                        </button>
                      )}
                    </div>
                    <AnimatePresence>
                      {item.children && expanded === item.label && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pb-4 pl-4 text-stone-600"
                        >
                          {item.children.map((child) => (
                            <li key={child} className="py-1 text-base">
                              {child}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </nav>
            <section className="relative mt-10 pb-20 sm:mt-24 sm:pb-28">
              <h2 className="text-3xl font-extrabold text-navy-800">
                Get In Touch
              </h2>
              <div className="mt-8 space-y-7">
                {contactItems.map(({ title, detail, icon: Icon }) => (
                  <div key={title} className="flex gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy-900 text-amber-400">
                      <Icon size={23} />
                    </span>
                    <div>
                      <p className="text-sm font-bold leading-tight sm:text-lg">
                        {title}
                      </p>
                      <p className="mt-1 text-sm text-navy-800">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <div
              aria-hidden
              className="bottom-50 absolute -right-40 size-[34rem] rotate-[12deg] rounded-[25%] bg-cream-100"
            />
            <div className="relative flex justify-end">
              <Button href={bookingUrl}>Let&apos;s Talk</Button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
