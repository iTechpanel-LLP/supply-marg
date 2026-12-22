import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function MobileStickyCta({ copy }) {
  return (
    <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <Button
        asChild
        size="lg"
        className="min-h-11 w-full bg-brand-orange-dark text-white shadow-brand hover:bg-brand-orange-dark/90"
      >
        <a href="#download">
          <Download className="size-4" aria-hidden="true" />
          <span>{copy.stickyAppCta}</span>
        </a>
      </Button>
    </div>
  )
}

