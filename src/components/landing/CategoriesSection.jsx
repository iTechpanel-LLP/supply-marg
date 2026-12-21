import { CupSoda, Flower2, Leaf, Milk, Wheat } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { LAUNCH_CATEGORIES, SAMPLE_CATALOGUE } from '@/data/landingContent'

const CATEGORY_VISUALS = {
  dairy: { Icon: Milk, bg: 'bg-brand-navy-soft dark:bg-secondary' },
  bakery: { Icon: Wheat, bg: 'bg-brand-orange-soft dark:bg-secondary' },
  fruits: { Icon: Leaf, bg: 'bg-brand-navy-soft dark:bg-secondary' },
  flowers: { Icon: Flower2, bg: 'bg-brand-orange-soft dark:bg-secondary' },
  beverages: { Icon: CupSoda, bg: 'bg-brand-navy-soft dark:bg-secondary' },
}

export function CategoriesSection({ copy, language }) {
  const { categories } = copy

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

        {/* Category Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 [&>*:last-child:nth-child(odd)]:col-span-2 lg:grid-cols-5 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
          {LAUNCH_CATEGORIES.map((category) => {
            const loc = category[language] ?? category.en
            const visual = CATEGORY_VISUALS[category.id] ?? CATEGORY_VISUALS.dairy
            const Icon = visual.Icon

            return (
              <Card
                key={category.id}
                className="group gap-0 overflow-hidden border-border bg-card py-0 shadow-brand"
              >
                <div className={`relative aspect-[4/3] w-full overflow-hidden ${visual.bg}`}>
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={`${loc.name} — ${loc.items}`}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  ) : (
                    <div className="flex size-full flex-col items-center justify-center gap-2 text-brand-navy dark:text-foreground">
                      <Icon className="size-11 stroke-[1.75]" aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="space-y-1.5 p-4">
                  <h3 className="font-display text-base font-bold text-foreground">{loc.name}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{loc.items}</p>
                  <Badge variant="secondary" className="mt-1 font-display tabular-nums">
                    {loc.fromPrice}
                  </Badge>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Sample Catalogue Table */}
        <Card className="gap-0 overflow-hidden border-border bg-card py-0 shadow-brand">
          <div className="border-b border-border px-5 py-4 sm:px-6">
            <h3 className="font-display text-lg font-bold text-foreground">
              {categories.catalogueHeading}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/70 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                <tr>
                  <th className="px-5 py-3 sm:px-6">{categories.itemColumn}</th>
                  <th className="px-5 py-3 sm:px-6">{categories.unitColumn}</th>
                  <th className="px-5 py-3 text-right sm:px-6">{categories.priceColumn}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SAMPLE_CATALOGUE.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/40">
                    <td className="px-5 py-3.5 font-medium text-foreground sm:px-6">
                      <span>{item.name[language] ?? item.name.en}</span>
                      {item.size && (
                        <span className="ml-2 text-xs text-muted-foreground">({item.size})</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground sm:px-6">
                      {item.unit ? item.unit[language] ?? item.unit.en : '—'}
                    </td>
                    <td className="px-5 py-3.5 text-right font-display font-bold tabular-nums text-foreground sm:px-6">
                      {item.price !== null
                        ? `₹${item.price.toFixed(2)}`
                        : categories.priceOnRequest}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  )
}
