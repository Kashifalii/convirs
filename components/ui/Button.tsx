'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';
interface ButtonProps { href: string; children: string; variant?: 'amber' | 'light' | 'outline'; className?: string }
export function Button({ href, children, variant = 'amber', className }: ButtonProps) { const reduce = useReducedMotion(); const styles = { amber: 'bg-amber-500 text-navy-950 hover:bg-amber-400', light: 'bg-white text-navy-950 hover:bg-cream-100', outline: 'border border-white/80 text-white hover:bg-white hover:text-navy-950' }; return <motion.div whileHover={reduce ? undefined : { scale: 1.03 }} whileTap={reduce ? undefined : { scale: 0.97 }}><Link href={href} className={cn('inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-extrabold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/50', styles[variant], className)}>{children}<ArrowUpRight size={17} strokeWidth={2.8} /></Link></motion.div>; }
