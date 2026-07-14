export function DesignerCredit({
  className = '',
  tone = 'light',
}: {
  className?: string
  tone?: 'light' | 'dark' | 'on-dark'
}) {
  const muted =
    tone === 'on-dark'
      ? 'text-white/50'
      : tone === 'dark'
        ? 'text-charcoal/50'
        : 'text-charcoal/45'
  const name =
    tone === 'on-dark' ? 'text-gold' : 'text-gold-dark'

  return (
    <p className={`text-xs tracking-wide ${muted} ${className}`}>
      Developed and designed by:{' '}
      <span className={`font-medium ${name}`}>mohamed naser</span>
    </p>
  )
}
