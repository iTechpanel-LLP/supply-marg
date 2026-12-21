import { Download } from 'lucide-react'

export function MobileStickyCta({ copy }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <a
        href="#download"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-orange-dark text-sm font-semibold text-white shadow-brand outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <Download className="size-4" aria-hidden="true" />
        {copy.stickyAppCta}
      </a>
    </div>
  )
}
