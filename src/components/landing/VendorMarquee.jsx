import { usePublicData } from '@/hooks/usePublicData'
import { fetchPublicItems } from '@/lib/publicApi'
import { itemImage, pickItems } from '@/lib/itemImage'

// An endless strip of items vendors deliver, straight from the catalogue. The second copy makes the loop seamless.
export function VendorMarquee({ language }) {
  const { status, data } = usePublicData(fetchPublicItems, language)
  const items = pickItems(data ?? [], 10)
  if (status === 'error' || (status === 'ready' && items.length === 0)) return null

  return (
    <section data-own aria-label={language === 'hi' ? 'हर तरह के विक्रेता' : 'Vendors of every kind'} className="marquee-wrap min-h-64 overflow-hidden py-14 sm:min-h-[23rem] sm:py-20">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex gap-4 pr-4 sm:gap-6 sm:pr-6">
            {items.map((item) => (
              <li key={item.id} className="glass w-36 shrink-0 rounded-3xl p-3 text-center sm:w-52 sm:p-4">
                <img src={itemImage(item.image)} alt="" width={256} height={256} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
                <p className="mt-3 truncate font-display text-sm font-semibold sm:text-base">{item.name}</p>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
