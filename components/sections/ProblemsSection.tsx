import { ArrowUpRight } from 'lucide-react';
import { problems } from '@/lib/constants';
import { NumberedBadge } from '@/components/ui/NumberedBadge';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
export function ProblemsSection() {
  return (
    <section className="bg-navy-900 px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        <AnimatedSection>
          <p className="inline-block bg-navy-950 px-3 py-2 text-xs font-bold uppercase text-amber-500">
            Sounds Familiar?
          </p>
          <h2 className="mt-5 w-full text-3xl font-bold leading-tight sm:text-4xl lg:max-w-xl">
            Most local business owners are dealing with the same{' '}
            <span className="text-amber-500">two problems:</span> software that
            doesn&apos;t fit, and marketing that doesn&apos;t work.
          </h2>
          <a
            href="#services"
            className="mt-7 inline-flex items-center gap-1 text-sm font-bold text-amber-400 hover:text-amber-500"
          >
            Convirs fixes both <ArrowUpRight size={16} />
          </a>
        </AnimatedSection>
        <div className="space-y-4">
          {problems.map((problem) => (
            <AnimatedSection key={problem.number}>
              <article className="flex flex-col gap-4 rounded-md bg-amber-500 p-4 text-navy-950 shadow-soft sm:flex-row">
                <NumberedBadge number={problem.number} />
                <div>
                  <h3 className="font-extrabold leading-tight">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy-900/80">
                    {problem.description}
                  </p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
