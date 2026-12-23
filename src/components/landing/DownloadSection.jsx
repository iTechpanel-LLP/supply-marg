import { motion, useReducedMotion } from 'motion/react'
import { IndianRupee, QrCode, ReceiptText, Route, Truck } from 'lucide-react'
import { PhoneFrame } from '@/components/landing/PhoneFrame'
import { Card } from '@/components/ui/card'
import { AppleIcon, GooglePlayIcon } from '@/components/ui/store-icons'
import { ENTER } from '@/lib/motion'

const FEATURE_ICONS = [Route, Truck, ReceiptText, IndianRupee]

// Not links yet: the app is not listed on either store.
function StoreBadge({ icon: Icon, sub, label }) {
  return (
    <div className="glass glass-night flex min-h-16 items-center gap-3.5 rounded-2xl px-5 py-3 sm:min-w-56">
      <Icon className="size-8 shrink-0 text-white" />
      <span className="text-left leading-tight">
        <span className="block text-xs font-medium text-white/75">{sub}</span>
        <span className="mt-0.5 block font-display text-lg font-bold" translate="no">{label}</span>
      </span>
    </div>
  )
}

export function DownloadSection({ copy }) {
  const { download, screens } = copy
  const reduce = useReducedMotion()
  const phones = [
    { id: 'home', alt: screens.items[0].title, className: 'z-10 w-44 sm:w-52', from: { rotate: 0, x: 0 }, to: { rotate: -7, x: 0 } },
    { id: 'c-home', alt: screens.customer.items[0].title, className: '-ml-16 mt-10 w-44 sm:w-52', from: { rotate: 0, x: -40 }, to: { rotate: 8, x: 0 } },
  ]

  return (
    <section id="download" aria-labelledby="download-heading" className="scroll-mt-20 py-14 sm:py-20">
      <div className="page-container">
        <Card className="glass-night relative overflow-hidden bg-brand-navy-dark py-0 text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 right-0 size-[30rem] rounded-full bg-brand-orange/35 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.35fr_1fr]">
            <div className="space-y-6 p-6 sm:p-10 lg:py-14 lg:pl-14">
              <h2 id="download-heading" className="headline-lg font-display">{download.heading}</h2>
              <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{download.subtitle}</p>

              <ul className="flex flex-wrap gap-2">
                {download.features.map((feature, index) => {
                  const Icon = FEATURE_ICONS[index]
                  return (
                    <li key={feature} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1.5 pr-4 pl-1.5 text-sm font-semibold">
                      <span className="flex size-7 items-center justify-center rounded-full bg-brand-orange-dark">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  )
                })}
              </ul>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <StoreBadge icon={GooglePlayIcon} sub={download.googlePlaySub} label={download.googlePlay} />
                <StoreBadge icon={AppleIcon} sub={download.appStoreSub} label={download.appStore} />
              </div>

              <p className="flex items-start gap-2.5 text-sm text-white/70">
                <QrCode className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {download.qrNote}
              </p>
            </div>

            {/* The phones run off the bottom edge of the panel. */}
            <div className="flex h-72 items-start justify-center overflow-hidden pt-8 sm:h-96 lg:h-auto lg:min-h-full lg:pt-12">
              <div className="flex items-start lg:absolute lg:top-12">
                {phones.map((phone, index) => (
                  <motion.div
                    key={phone.id}
                    className={phone.className}
                    initial={reduce ? false : { ...phone.from, y: 80 }}
                    whileInView={reduce ? { ...phone.to, rotate: 0, y: 0 } : { ...phone.to, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={reduce ? { duration: 0 } : { ...ENTER, delay: index * 0.12 }}
                  >
                    <PhoneFrame src={`/images/app/${phone.id}.jpg`} alt={phone.alt} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
