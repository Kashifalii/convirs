import type { LucideIcon } from 'lucide-react';
export interface NavLink { label: string; href: string; children?: string[] }
export interface Stat { value: string; label: string; detail: string }
export interface Service { title: string; description: string; icon: LucideIcon }
export interface Problem { number: string; title: string; description: string }
export interface ContactItem { title: string; detail: string; caption: string; icon: LucideIcon }
export interface Step { number: string; title: string; description: string }
