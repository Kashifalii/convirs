import { coreServices } from '@/lib/constants';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
export function WhatWeDo() {
  return (
    <section
      id="services"
      className="bg-navy-900 px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <AnimatedSection>
          <SectionEyebrow>What We Do</SectionEyebrow>
          <h2 className="max-w-md text-3xl font-extrabold leading-tight sm:text-4xl">
            Two Ways We Help Local Businesses Win
          </h2>
          <p className="mt-4 max-w-md text-sm text-white/70">
            Most agencies do one thing. We do two — and they work together.
          </p>
        </AnimatedSection>
        <div className="flex flex-col gap-5 sm:flex-row">
          {coreServices.map(({ title, description, icon: Icon }) => (
            <AnimatedSection key={title}>
              <article className="rounded-md border border-amber-500/70 bg-navy-800 p-6">
                <div className="flex items-start justify-between">
                  <Icon className="text-amber-500" />
                  <span className="grid size-5 place-items-center rounded-full border border-amber-500 text-xs text-amber-500">
                    ↗
                  </span>
                </div>
                <h3 className="mt-5 font-bold text-amber-500">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {description}
                </p>
                <a
                  href="#offers"
                  className="mt-5 inline-block text-xs font-bold text-white"
                >
                  Learn About {title} →
                </a>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
