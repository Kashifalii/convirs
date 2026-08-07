import { cn } from '@/lib/utils';
export function SectionEyebrow({ children, className }: { children: string; className?: string }) { return <p className={cn('mb-2 text-xs font-extrabold uppercase tracking-wider text-amber-500', className)}>{children}</p>; }
