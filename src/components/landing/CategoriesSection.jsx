import { Button } from '@/components/ui/button'
import { LAUNCH_CATEGORIES } from '@/data/landingContent'
import { fetchPublicItems } from '@/lib/publicApi'
import { usePublicData } from '@/hooks/usePublicData'
import { Skeleton } from '@/components/ui/skeleton'

function ItemCatalogue({ copy, state }) {
  const c = copy.categories
  if (state.status === 'loading') {
    return (
      <div role="status" className="space-y-2 rounded-xl border border-border bg-card p-4">
        <span className="sr-only">{c.loading}</span>
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    )
  }
  if (state.status === 'error') {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-6">
        <p className="text-sm text-destructive">{c.loadError}</p>
        <Button type="button" variant="outline" size="sm" onClick={state.retry}>
          {c.retry}
        </Button>
      </div>
    )
  }
  const items = { data: state.data }
  if (items.data.length === 0) {
    return <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">{c.empty}</p>
  }
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{c.catalogueHeading}</caption>
        <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">{c.itemColumn}</th>
            <th scope="col" className="px-4 py-3 font-semibold">{c.unitColumn}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {items.data.map((item) => (
            <tr key={item.id} className="hover:bg-muted/40">
              <td className="px-4 py-3">
                <span className="flex items-center gap-3">
                  {item.image && <img src={item.image} alt="" width="36" height="36" loading="lazy" className="size-9 rounded-md object-cover" />}
                  <span className="font-medium text-foreground">{item.name}</span>
                </span>
              </td>
              <td className="px-4 py-3 text-muted-foreground">{item.unit ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function CategoriesSection({ copy, language }) {
  const c = copy.categories
  const itemsState = usePublicData(fetchPublicItems, language)
  return (
    <section id="categories" aria-labelledby="categories-heading" className="scroll-mt-24 border-b border-border py-16 sm:py-20">
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 id="categories-heading" className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-4xl">
            {c.heading}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{c.subtitle}</p>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
          {LAUNCH_CATEGORIES.map((cat) => (
            <li key={cat.id} className="group relative overflow-hidden rounded-xl border border-border bg-card">
              <img src={cat.image} alt="" loading="lazy" decoding="async" width="400" height="300" className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
              <div className="p-3.5">
                <p className="font-display text-sm font-bold text-foreground">{cat[language].name}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{cat[language].items}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-foreground">{c.catalogueHeading}</h3>
            <ItemCatalogue copy={copy} state={itemsState} />
          </div>
        </div>
      </div>
    </section>
  )
}
