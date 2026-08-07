import { AnimatedSection } from '@/components/shared/AnimatedSection';

const chartRows = ['w-4/5', 'w-1/3', 'w-7/12', 'w-2/5', 'w-3/4', 'w-1/4', 'w-1/2'];
const secondaryRows = ['w-2/5', 'w-3/4', 'w-1/2', 'w-4/5', 'w-1/3', 'w-7/12', 'w-2/5'];

export function ResultsSection() {
  return <section id="results" className="relative overflow-hidden bg-lavender-100 px-10 py-14 text-ink-900 sm:px-12 sm:py-16 lg:px-16 lg:py-24">
    <div className="absolute -left-24 top-0 size-80 rounded-full bg-white/55" />
    <AnimatedSection className="relative mx-auto max-w-6xl text-center">
      <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-500">Real Results</p><h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Numbers From Actual Clients</h2><p className="mt-1 text-xs text-gray-500 sm:text-sm">These are real businesses in Southwest Missouri. Real calls. Real revenue. Screenshots available on request.</p>
      <div className="mt-7 rounded-lg bg-white p-4 text-left shadow-soft sm:p-6 lg:p-8"><div className="grid gap-6 lg:grid-cols-[10rem_1fr]"><div><h3 className="text-sm font-bold">Total Leads and Call - Monthly</h3><p className="mt-4 text-xl font-extrabold">$45,366<span className="text-xs font-medium text-gray-500">+ booked revenue</span></p><ul className="mt-4 space-y-1 text-[10px] font-medium text-gray-500"><li>Mar–Jul</li><li>6-month window</li><li>60% close · $200 min job</li><li>Revenue assumptions</li></ul><div className="mt-4 flex h-20 items-end gap-1 rounded border p-2"><i className="h-6 flex-1 bg-sky-300" /><i className="h-12 flex-1 bg-amber-400" /><i className="h-9 flex-1 bg-sky-300" /><i className="h-16 flex-1 bg-amber-400" /><i className="h-11 flex-1 bg-sky-300" /><i className="h-14 flex-1 bg-amber-400" /></div></div><div><div className="flex justify-end"><span className="rounded-full border border-gray-200 px-3 py-1 text-[9px] font-bold text-gray-500">Estimated Monthly</span></div><div className="mt-3 space-y-2">{chartRows.map((row, index) => <div key={row + index} className="h-3 rounded-full bg-sky-100"><div className={`h-full rounded-full ${index % 2 === 0 ? 'bg-violet-400' : 'bg-sky-300'} ${row}`} /></div>)}{secondaryRows.map((row, index) => <div key={row + index} className="h-3 rounded-full bg-sky-100"><div className={`h-full rounded-full bg-sky-300 ${row}`} /></div>)}</div><div className="mt-4 flex justify-between text-[9px] text-gray-500"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div></div></div></div><p className="mt-4 text-[10px] text-gray-500">Actual results vary by business. These are conservative floor figures, not projections.</p>
    </AnimatedSection>
  </section>;
}
