import { AnimatedSection } from '@/components/shared/AnimatedSection';

const bars = ['h-[38%]', 'h-[62%]', 'h-[45%]', 'h-[76%]', 'h-[51%]', 'h-[90%]', 'h-[58%]', 'h-[73%]', 'h-[42%]', 'h-[86%]', 'h-[60%]', 'h-[68%]'];
const secondaryBars = ['h-[16%]', 'h-[40%]', 'h-[23%]', 'h-[54%]', 'h-[29%]', 'h-[68%]', 'h-[36%]', 'h-[51%]', 'h-[20%]', 'h-[64%]', 'h-[38%]', 'h-[46%]'];

export function ResultsSection() {
  return <section id="results" className="relative overflow-hidden bg-lavender-100 px-6 py-20 text-ink-900 sm:px-10 lg:py-28">
    <div className="absolute -left-24 top-0 size-80 rounded-full bg-white/50" />
    <AnimatedSection className="relative mx-auto max-w-5xl text-center">
      <p className="text-xs font-extrabold uppercase tracking-wider text-amber-500">Real Results</p>
      <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">Numbers From Actual Clients</h2>
      <p className="mt-2 text-sm text-gray-500">These are real businesses in Southwest Missouri. Real calls. Real revenue.</p>
      <div className="mt-10 rounded-lg bg-white p-5 text-left shadow-soft sm:p-8">
        <div className="flex flex-wrap justify-between gap-5"><div><h3 className="font-bold">Total Leads and Call - Monthly</h3><p className="mt-4 text-2xl font-extrabold">$45,366<span className="text-sm font-medium text-gray-500">+ booked revenue</span></p></div><span className="rounded-full border px-3 py-1 text-[10px] font-bold text-gray-500">Estimated Monthly</span></div>
        <div className="mt-8 grid h-52 grid-cols-7 items-end gap-3 border-b border-l border-gray-200 p-4 sm:h-72">{bars.map((bar, index) => <div key={bar} className="flex h-full flex-col justify-end gap-1"><div className={`rounded-t bg-amber-500/90 ${bar}`} /><div className={`rounded-t bg-sky-300 ${secondaryBars[index]}`} /></div>)}</div>
        <div className="mt-3 flex justify-between text-[10px] text-gray-500"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
      </div>
      <p className="mt-5 text-xs text-gray-500">Actual results vary by business. These are conservative floor figures, not projections.</p>
    </AnimatedSection>
  </section>;
}
