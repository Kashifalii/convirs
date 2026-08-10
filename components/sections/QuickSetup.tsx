import { bookingUrl, steps } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
export function QuickSetup() {
  return (
    <section className="relative overflow-hidden bg-amber-400 px-6 py-20 text-navy-950 sm:px-10 lg:px-16 lg:py-28">
      <div className="absolute -left-8 top-12 size-36 rounded-[40%] border-2 border-amber-600/30" />
      <div className="relative mx-auto max-w-7xl text-center">
        <AnimatedSection>
          <p className="text-xs font-extrabold uppercase tracking-wider">
            Getting Started
          </p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Quick and Easy Setup
          </h2>
          <p className="mt-2 text-sm text-navy-900/70">
            Three steps from intro call to real results
          </p>
        </AnimatedSection>
        <div className="relative mt-12 grid gap-10 sm:gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <AnimatedSection key={step.number}>
              <article className="relative rounded-md bg-navy-900 p-6 text-white shadow-soft">
                <span className="absolute -top-5 left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full border-2 border-navy-900 bg-amber-400 font-extrabold text-navy-950">
                  {step.number}
                </span>
                <h3 className="mt-4 font-bold">{step.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-white/65">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-[calc(100%+8px)] top-1/2 hidden h-0.5 w-5 bg-navy-900 md:block"
                  />
                )}
              </article>
            </AnimatedSection>
          ))}
        </div>
        <div className="mt-10">
          <Button href={bookingUrl} variant="light">
            Book a Free 30-Minute Call
          </Button>
        </div>
      </div>
    </section>
  );
}
