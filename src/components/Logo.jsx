import Image from 'next/image'
import { cn } from '@/lib/utils'

// The wordmark with no background. The dark-theme file has white lettering.
// `onNight` is for places that are navy in both themes.
export function Logo({ onNight = false, className }) {
  const shared = cn('w-auto object-contain', className)
  if (onNight) return <Image src="/logo-clear-dark.png" width={130} height={80} alt="Supply Marg logo" className={shared} />

  return (
    <>
      <Image src="/logo-clear.png" width={130} height={80} alt="Supply Marg logo" className={cn(shared, 'dark:hidden')} />
      <Image src="/logo-clear-dark.png" width={130} height={80} alt="Supply Marg logo" className={cn(shared, 'hidden dark:block')} />
    </>
  )
}
