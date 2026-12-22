import { useState } from 'react'
import { ChevronDown, ChevronUp, Package } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { ProductRequestForm } from '@/components/landing/ProductRequestForm'
import { usePublicData } from '@/hooks/usePublicData'
import { fetchPublicItems } from '@/lib/publicApi'

const INITIAL_VISIBLE_ITEMS = 8

export function CategoriesSection({ copy, language }) {
  const { categories } = copy
  const { status, data, retry } = usePublicData(fetchPublicItems, language)
  const [showAll, setShowAll] = useState(false)
  const [failedImages, setFailedImages] = useState(() => new Set())
  const items = data ?? []
  const hasMore = items.length > INITIAL_VISIBLE_ITEMS
  const visibleItems = showAll ? items : items.slice(0, INITIAL_VISIBLE_ITEMS)

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="scroll-mt-20 border-b border-border bg-muted/35 py-14 sm:py-16"
    >
      <div className="page-container space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2
              id="categories-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              {categories.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {categories.subtitle}
            </p>
          </div>
          <div className="hidden items-center gap-1.5 md:flex" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-brand-navy dark:bg-foreground/60" />
            <span className="h-1 w-4 rounded-full bg-brand-orange" />
          </div>
        </div>

        {/* Live Item Catalog */}
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-brand">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <h3
                id="catalogue-heading"
                className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl"
              >
                {categories.catalogueHeading}
              </h3>
              {status === 'ready' && items.length > 0 && (
                <Badge variant="secondary" className="font-mono text-xs tabular-nums">
                  {items.length}
                </Badge>
              )}
            </div>

            {status === 'ready' && hasMore && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-expanded={showAll}
                aria-controls="catalogue-items-list"
                onClick={() => setShowAll((prev) => !prev)}
                className="gap-1.5 font-semibold"
              >
                <span>
                  {showAll
                    ? language === 'hi'
                      ? 'कम देखें'
                      : 'Show less'
                    : language === 'hi'
                      ? `सभी देखें (${items.length})`
                      : `View all (${items.length})`}
                </span>
                {showAll ? (
                  <ChevronUp className="size-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="size-4" aria-hidden="true" />
                )}
              </Button>
            )}
          </div>

          {status === 'loading' && (
            <div
              role="status"
              className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4"
            >
              <span className="sr-only">{categories.loading}</span>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="flex items-center gap-3.5 bg-card p-4">
                  <Skeleton className="size-12 shrink-0 rounded-lg" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-14 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm sm:px-6"
            >
              <p className="text-destructive">{categories.loadError}</p>
              <Button type="button" variant="outline" size="sm" onClick={retry}>
                {categories.retry}
              </Button>
            </div>
          )}

          {status === 'ready' && items.length === 0 && (
            <p className="px-5 py-8 text-center text-sm text-muted-foreground sm:px-6">
              {categories.empty}
            </p>
          )}

          {status === 'ready' && items.length > 0 && (
            <ul
              id="catalogue-items-list"
              aria-labelledby="catalogue-heading"
              className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4"
            >
              {visibleItems.map((item) => {
                const photo = item?.image || null
                const showPhoto = Boolean(photo && !failedImages.has(item.id))
                return (
                  <li
                    key={item.id}
                    className="group flex items-center gap-3.5 bg-card p-4 transition-colors duration-150 ease-out hover:bg-muted/35 motion-reduce:transition-none"
                  >
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-muted/60 sm:size-14">
                      {showPhoto ? (
                        <img
                          src={photo}
                          alt=""
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => {
                              if (prev.has(item.id)) return prev
                              const next = new Set(prev)
                              next.add(item.id)
                              return next
                            })
                          }
                          className="size-full object-cover transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-muted-foreground">
                          <Package className="size-5 stroke-[1.5]" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="line-clamp-2 font-display text-sm font-bold leading-snug text-foreground">
                        {item.name}
                      </p>
                      {item.unit && (
                        <span className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                          {item.unit}
                        </span>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Request Missing Item */}
        <ProductRequestForm copy={copy} />
      </div>
    </section>
  )
}
