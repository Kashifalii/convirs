import { cn } from '@/lib/utils';
export function BlobBackground({ className }: { className?: string }) { return <div aria-hidden="true" className={cn('pointer-events-none absolute -z-0 rounded-[45%_55%_42%_58%/52%_37%_63%_48%] bg-cream-100/90', className)} />; }
