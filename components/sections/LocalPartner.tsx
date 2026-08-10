import { contactItems } from '@/lib/constants';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { Button } from '@/components/ui/Button';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
export function LocalPartner() {
  return (
    <section
      id="about"
      className="bg-navy-950 px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <AnimatedSection>
          <SectionEyebrow>Based Here</SectionEyebrow>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Monett&apos;s Local Digital Partner
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/70">
            Convirs is based right here in Monett, MO. We build software and run
            marketing for local businesses across Southwest Missouri. We are not
            a big agency in a big city that doesn&apos;t know your community.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70">
            When you work with us, you&apos;re not getting handed off to an
            account manager you&apos;ve never met. You&apos;re working directly
            with the person who builds and runs everything.
          </p>
          <div className="mt-7">
            <Button href="#about">About Convirs</Button>
          </div>
        </AnimatedSection>
        <div className="space-y-4">
          {contactItems.map(({ title, detail, icon: Icon }) => (
            <AnimatedSection key={title}>
              <article className="flex gap-4 rounded-md bg-amber-500 p-5 text-navy-950">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-900 text-amber-400">
                  <Icon size={17} />
                </span>
                <div>
                  <h3 className="text-sm font-bold sm:text-base">{title}</h3>
                  <p className="mt-1 text-xs text-navy-900/75">{detail}</p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
