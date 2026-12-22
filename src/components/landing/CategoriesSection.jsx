import { useState } from 'react'
import { ChevronDown, ChevronUp, Package } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { ProductRequestForm } from '@/components/landing/ProductRequestForm'
import { LAUNCH_CATEGORIES } from '@/data/landingContent'
import { usePublicData } from '@/hooks/usePublicData'
import { fetchPublicItems } from '@/lib/publicApi'

const INITIAL_VISIBLE_ITEMS = 8

// Dedicated 1:1 studio product photo for each individual item
// (completely separate from the 5 category showcase banners above).
function resolveDedicatedItemPhoto(item) {
  const name = (item?.name ?? '').toLowerCase()
  if (/\beggs?\b|अंडा|अंडे/.test(name)) return '/images/items/eggs.jpg'
  if (/\bbananas?\b|केला|केले/.test(name)) return '/images/items/bananas.jpg'
  if (/\b(buttermilk|chaas)\b|छाछ/.test(name)) return '/images/items/buttermilk.jpg'
  if (/\bmilk\b|दूध/.test(name)) return '/images/items/milk.jpg'
  if (/\bbreads?\b|ब्रेड/.test(name)) return '/images/items/bread.jpg'
  if (/\bpaneer\b|पनीर/.test(name)) return '/images/items/paneer.jpg'
  if (/\bpav\b|पाव/.test(name)) return '/images/items/pav.jpg'
  if (/\b(flowers?|puja)\b|फूल|पूजा/.test(name)) return '/images/items/puja-flowers.jpg'
  return item?.image || null
}

export function CategoriesSection({ copy, language }) {
  const { categories } = copy
  const { status, data, retry } = usePublicData(fetchPublicItems, language)
  const [showAll, setShowAll] = useState(false)
  const items = data ?? []
  const hasMore = items.length > INITIAL_VISIBLE_ITEMS
  const visibleItems = showAll ? items : items.slice(0, INITIAL_VISIBLE_ITEMS)

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="scroll-mt-20 border-b border-border bg-muted/35 py-16 sm:py-20"
    >
      <div className="page-container space-y-12">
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

        {/* 1. Visual Category Showcase */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LAUNCH_CATEGORIES.map((category) => {
            const loc = category[language] ?? category.en
            return (
              <li key={category.id} className="flex">
                <Card className="group relative w-full overflow-hidden border-border bg-card p-0 shadow-brand transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-navy/30 motion-reduce:transition-none dark:hover:border-foreground/25">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <img
                      src={category.image}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/85 via-brand-navy-dark/25 to-transparent"
                    />
                    <div className="absolute right-0 bottom-0 left-0 p-3.5 text-white">
                      <h3 className="font-display text-base font-bold leading-tight">
                        {loc.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-white/85">
                        {loc.items}
                      </p>
                    </div>
                  </div>
                </Card>
              </li>
            )
          })}
        </ul>

        {/* 2. Seamless Borderless-Gap Live Item Catalog */}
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
                const photo = resolveDedicatedItemPhoto(item)
                return (
                  <li
                    key={item.id}
                    className="group flex items-center gap-3.5 bg-card p-4 transition-colors duration-150 ease-out hover:bg-muted/35 motion-reduce:transition-none"
                  >
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-muted/60 sm:size-14">
                      {photo ? (
                        <img
                          src={photo}
                          alt=""
                          loading="lazy"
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
