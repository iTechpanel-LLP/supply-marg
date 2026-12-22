import { Card } from '@/components/ui/card'
import { usePublicData } from '@/hooks/usePublicData'
import { fetchPublicItems } from '@/lib/publicApi'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { ProductRequestForm } from '@/components/landing/ProductRequestForm'

export function CategoriesSection({ copy, language }) {
  const { categories } = copy
  const { status, data, retry } = usePublicData(fetchPublicItems, language)
  const items = data ?? []

  return (
    <section
      aria-labelledby="categories-heading"
      className="border-b border-border bg-muted/40 py-16 sm:py-20"
    >
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2
            id="categories-heading"
            className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {categories.heading}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {categories.subtitle}
          </p>
        </div>

        {/* Live Deliverable Items (from API, no prices shown) */}
        <Card className="gap-0 overflow-hidden border-border bg-card py-0 shadow-brand">
          <div className="border-b border-border px-5 py-4 sm:px-6">
            <h3 id="catalogue-heading" className="font-display text-lg font-bold text-foreground">
              {categories.catalogueHeading}
            </h3>
          </div>

          {status === 'loading' && (
            <div role="status" className="divide-y divide-border">
              <span className="sr-only">{categories.loading}</span>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-3.5 sm:px-6">
                  <Skeleton className="size-10 shrink-0 rounded-md" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="ml-auto h-4 w-12" />
                </div>
              ))}
            </div>
          )}

          {status === 'error' && (
            <div role="alert" className="flex flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm sm:px-6">
              <p className="text-destructive">{categories.loadError}</p>
              <Button type="button" variant="outline" size="sm" onClick={retry}>{categories.retry}</Button>
            </div>
          )}

          {status === 'ready' && items.length === 0 && (
            <p className="px-5 py-6 text-sm text-muted-foreground sm:px-6">{categories.empty}</p>
          )}

          {status === 'ready' && items.length > 0 && (
            <div className="overflow-x-auto">
              <table aria-labelledby="catalogue-heading" className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted/70 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  <tr>
                    <th className="px-5 py-3 sm:px-6">{categories.itemColumn}</th>
                    <th className="px-5 py-3 sm:px-6">{categories.unitColumn}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {items.map((item) => (
                    <tr key={item.id} className="hover:bg-muted/40">
                      <td className="px-5 py-3.5 font-medium text-foreground sm:px-6">
                        <span className="flex items-center gap-3">
                          {item.image && (
                            <img
                              src={item.image}
                              alt=""
                              loading="lazy"
                              className="size-10 rounded-md object-cover"
                            />
                          )}
                          {item.name}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground sm:px-6">
                        {item.unit ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <ProductRequestForm copy={copy} />
      </div>
    </section>
  )
}
