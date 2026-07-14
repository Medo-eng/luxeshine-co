import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const links = [
  { href: '#process', label: 'Our Process' },
  { href: '#why', label: 'Why LuxeShine' },
  { href: '#estimate', label: 'Estimate Price' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={`mx-auto max-w-7xl overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 md:rounded-full ${
          scrolled
            ? 'border-emerald-deep/10 bg-white/85 shadow-lg shadow-emerald-deep/10'
            : 'border-white/50 bg-white/70 shadow-md shadow-emerald-deep/5'
        }`}
      >
        <nav className="flex h-14 items-center justify-between px-4 md:h-16 md:px-6">
          <motion.a
            href="#top"
            whileHover={{ letterSpacing: '0.18em' }}
            transition={{ duration: 0.25 }}
            className="font-serif text-xl tracking-[0.12em] text-emerald-deep md:text-2xl"
            aria-label="LuxeShine home"
          >
            LUXESHINE
          </motion.a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-sm font-medium text-charcoal/75 transition-colors hover:text-emerald-deep"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <motion.a
              href="#estimate"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="hidden rounded-full bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-deep/20 transition-colors hover:bg-emerald md:inline-flex"
            >
              Book Clean Now
            </motion.a>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-emerald-deep md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">Menu</span>
              <div className="flex w-5 flex-col gap-1.5">
                <span
                  className={`h-0.5 w-full bg-current transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`}
                />
                <span
                  className={`h-0.5 w-full bg-current transition-opacity ${open ? 'opacity-0' : ''}`}
                />
                <span
                  className={`h-0.5 w-full bg-current transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`}
                />
              </div>
            </button>
          </div>
        </nav>

        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="border-t border-emerald-deep/5 px-4 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block py-2 text-sm font-medium text-charcoal"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#estimate"
                  onClick={() => setOpen(false)}
                  className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-emerald-deep px-5 py-3 text-sm font-semibold text-white"
                >
                  Book Clean Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </div>
    </header>
  )
}
