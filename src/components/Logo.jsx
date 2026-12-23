import { cn } from '@/lib/utils'

// The wordmark with no background. The dark-theme file has white lettering.
// `onNight` is for places that are navy in both themes.
export function Logo({ onNight = false, className }) {
  const shared = cn('w-auto object-contain', className)
  if (onNight) return <img src="/logo-clear-dark.png" width={260} height={160} alt="Supply Marg logo" className={shared} />

  return (
    <>
      <img src="/logo-clear.png" width={260} height={160} alt="Supply Marg logo" className={cn(shared, 'dark:hidden')} />
      <img src="/logo-clear-dark.png" width={260} height={160} alt="Supply Marg logo" className={cn(shared, 'hidden dark:block')} />
    </>
  )
}
