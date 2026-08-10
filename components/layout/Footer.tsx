import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { footerColumns } from '@/lib/constants';
import { Brand } from './Header';
export function Footer() {
  return (
    <footer className="bg-navy-900 px-6 py-16 text-white sm:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_2fr]">
        <div>
          <Brand />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/70">
            Our mission at Convirs is to proclaim God&apos;s Kingdom through the
            work that we do, showing up with integrity and genuine care for
            every client.
          </p>
          <div className="mt-5 flex gap-3 text-amber-400">
            <Facebook
              size={16}
              className="cursor-pointer hover:text-amber-400"
            />
            <Linkedin
              size={16}
              className="cursor-pointer hover:text-amber-400"
            />
            <Instagram
              size={16}
              className="cursor-pointer hover:text-amber-400"
            />
          </div>
        </div>
        <div className="min-w-[380px]:grid-cols-2 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs font-bold uppercase text-amber-500">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-amber-400">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-2 border-t border-white/15 pt-5 text-xs text-white/45 sm:flex-row">
        <p>© 2025 Convirs. All rights reserved. Based in Monett, MO.</p>
        <p>Serving local businesses across Southwest Missouri</p>
      </div>
    </footer>
  );
}
