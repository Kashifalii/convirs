'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { bookingUrl, stats } from '@/lib/constants';
import { BlobBackground } from '@/components/shared/BlobBackground';
import { Button } from '@/components/ui/Button';

export function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="relative h-auto overflow-hidden bg-navy-950 px-10 pb-14 pt-28 text-white sm:px-12 lg:px-16 lg:pb-20">
      <BlobBackground className="right-[-22rem] top-[-19rem] size-[48rem] rotate-[-30deg] opacity-[.09]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 py-0 sm:py-11 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <p className="text-[10px] font-bold text-white/65 sm:text-xs">
            Custom Software · Websites · Marketing · Southwest Missouri
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl sm:leading-none lg:text-6xl">
            We Help <span className="text-amber-500">Local Businesses</span>
            <TrendingUp
              className="ml-2 mr-2 inline-block text-amber-500 sm:ml-0"
              size={60}
            />
            Run Better and Grow.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Convirs builds custom software and runs digital marketing for local
            businesses across Southwest Missouri. We handle the technical side
            so you can focus on running your business.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={bookingUrl}>
              Let&apos;s Talk, Free 30-Minute Call
            </Button>
            <Button href="#services" variant="light">
              See Our Services &amp; Pricing
            </Button>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.value}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduceMotion ? 0 : 0.3 + index * 0.15,
                duration: 0.55,
              }}
              className="ml-auto w-full rounded-md border border-amber-500/70 bg-navy-800/85 p-3 shadow-glow sm:max-w-[240px]"
            >
              <div className="flex items-center justify-between">
                <strong className="text-xl text-amber-500">{stat.value}</strong>
                <ArrowUpRight size={14} className="text-amber-400" />
              </div>
              <p className="mt-1 text-[10px] text-white/85">{stat.label}</p>
              <p className="mt-1 text-[9px] text-white/45">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
