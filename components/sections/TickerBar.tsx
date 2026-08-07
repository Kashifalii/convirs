'use client';
import { motion, useReducedMotion } from 'framer-motion';
const words = ['No long-term contracts', 'Local to Monett, MO', 'Real results for real businesses', 'No long-term contracts', 'Local to Monett, MO', 'Real results for real businesses'];
export function TickerBar() { const reduce = useReducedMotion(); return <section aria-label="Convirs promises" className="overflow-hidden bg-amber-500 py-3 text-navy-950"><motion.div className="flex w-max gap-8 whitespace-nowrap text-sm font-extrabold" animate={reduce ? undefined : { x: ['0%', '-50%'] }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}>{[...words, ...words].map((word, index) => <span key={`${word}-${index}`}>{word} <b className="ml-8">•</b></span>)}</motion.div></section>; }
