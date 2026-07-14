import { DesignerCredit } from './DesignerCredit'

export function Footer() {
  return (
    <footer className="border-t border-emerald-deep/10 bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-serif text-lg tracking-[0.14em] text-emerald-deep">
              LUXESHINE
            </p>
            <p className="mt-1 text-sm text-charcoal/55">
              Luxury residential cleaning & detailing.
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-charcoal/65">
            <a href="#process" className="hover:text-emerald-deep">
              Our Process
            </a>
            <a href="#why" className="hover:text-emerald-deep">
              Why LuxeShine
            </a>
            <a href="#estimate" className="hover:text-emerald-deep">
              Estimate Price
            </a>
          </nav>
          <p className="text-xs text-charcoal/40">
            © {new Date().getFullYear()} LuxeShine Co. All rights reserved.
          </p>
        </div>
        <div className="mt-8 border-t border-emerald-deep/8 pt-6 text-center">
          <DesignerCredit tone="dark" />
        </div>
      </div>
    </footer>
  )
}
