import { cn } from '@/lib/utils'

// Placeholder block for loading states. Decorative: pair with a visible or
// screen-reader status message in the parent.
export function Skeleton({ className, ...props }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-md bg-muted motion-reduce:animate-none', className)}
      {...props}
    />
  )
}
