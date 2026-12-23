import { motion, useReducedMotion } from 'motion/react'
import { ENTER, STAGGER } from '@/lib/motion'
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
  const reduce = useReducedMotion()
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
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="page-container space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2
              id="categories-heading"
              className="headline-lg font-display text-foreground"
            >
              {categories.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {categories.subtitle}
            </p>
          </div>
        </div>

        <div className="glass overflow-hidden rounded-3xl">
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
                <div key={i} className="flex items-center gap-3.5 bg-card/40 p-4">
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
              className="grid grid-cols-2 gap-3 p-3 sm:p-4 lg:grid-cols-4"
            >
              {visibleItems.map((item, order) => {
                const photo = item?.image || null
                const showPhoto = Boolean(photo && !failedImages.has(photo))
                return (
                  <motion.li
                    key={item.id}
                    className="group flex flex-col items-center gap-3 rounded-2xl border border-border/60 bg-card/60 p-4 text-center transition-[box-shadow,border-color,translate] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 duration-500 ease-glass hover:border-brand-orange/50 hover:shadow-[0_18px_40px_-22px_rgb(4_41_90/0.5)]"
                    initial={reduce ? false : { opacity: 0.35, scale: 0.9, y: 24 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ ...ENTER, delay: (order % 4) * STAGGER }}
                  >
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-muted/60 sm:size-24">
                      {showPhoto ? (
                        <img
                          width={96}
                          height={96}
                          src={photo}
                          alt=""
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => {
                              if (prev.has(photo)) return prev
                              const next = new Set(prev)
                              next.add(photo)
                              return next
                            })
                          }
                          className="size-full object-cover transition-transform duration-500 ease-glass group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-muted-foreground">
                          <Package className="size-5 stroke-[1.5]" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <p className="line-clamp-2 font-display text-sm font-bold leading-snug text-foreground">
                        {item.name}
                      </p>
                      {item.unit && (
                        <span className="inline-flex items-center rounded-md bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                          {item.unit}
                        </span>
                      )}
                    </div>
                  </motion.li>
                )
              })}
            </ul>
          )}
        </div>

        <ProductRequestForm copy={copy} />
      </div>
    </section>
  )
}
