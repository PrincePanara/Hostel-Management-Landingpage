import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MenuIcon, XIcon, ArrowRightIcon } from 'lucide-react';
import { Logo } from './ui/Logo';
import { navLinks } from '../data/site';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex w-full max-w-[1200px] items-center justify-between rounded-[20px] px-4 py-3 transition-all duration-300 sm:px-5 ${scrolled ? 'glass border border-line shadow-soft' : 'border border-transparent'}`
        }>

        <a href="#top" aria-label="Havyn home" className="shrink-0">
          <h1 className='text-xl text-primary'>Iceland Hostel</h1>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            <li key={link.label}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-accent-soft/50 hover:text-ink">

                {link.label}
              </a>
            </li>
          )}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="#cta"
            className="group inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-canvas shadow-glow transition-all hover:bg-primary-deep">

            Book a demo
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink lg:hidden">

          {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open &&
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="glass mx-auto mt-2 w-full max-w-[1200px] rounded-[20px] border border-line p-3 shadow-lift lg:hidden">

            <ul className="flex flex-col">
              {navLinks.map((link) =>
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-ink hover:bg-accent-soft/50">

                    {link.label}
                  </a>
                </li>
              )}
            </ul>
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center rounded-2xl bg-primary px-4 py-3 text-sm font-medium text-canvas">

              Book a demo
            </a>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}