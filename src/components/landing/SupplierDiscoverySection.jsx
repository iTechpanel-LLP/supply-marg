import { useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Lock, MapPin, Search, Store, X } from 'lucide-react'
import { LeadsNotConfiguredError, submitLead } from '@/lib/leads'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { LAUNCH_CATEGORIES, SAMPLE_SUPPLIERS } from '@/data/landingContent'
import { cn } from '@/lib/utils'

const MAX_MESSAGE_LENGTH = 200

export function SupplierDiscoverySection({ copy, language }) {
  const { discovery } = copy
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sentIds, setSentIds] = useState([])
  const [modalSupplier, setModalSupplier] = useState(null)
  const [message, setMessage] = useState('')
  const [notifySubmitted, setNotifySubmitted] = useState(false)
  const [modalError, setModalError] = useState(null)
  const [notifyError, setNotifyError] = useState(null)
  const [sending, setSending] = useState(false)
  const messageRef = useRef(null)
  const dialogRef = useRef(null)
  const openerRef = useRef(null)

  // Dialog keyboard handling: Escape closes, Tab stays inside the dialog,
  // and focus returns to the button that opened it when it closes.
  useEffect(() => {
    if (!modalSupplier) return undefined
    messageRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalSupplier(null)
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll(
        'button:not([disabled]), textarea, input, select, a[href], [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      openerRef.current?.focus()
    }
  }, [modalSupplier])

  const categoryNameMap = useMemo(() => {
    const map = {}
    for (const cat of LAUNCH_CATEGORIES) {
      map[cat.id] = cat[language]?.name ?? cat.en.name
    }
    return map
  }, [language])

  const filteredSuppliers = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return SAMPLE_SUPPLIERS.filter((supplier) => {
      const matchesCategory =
        selectedCategory === 'all' || supplier.categories.includes(selectedCategory)
      if (!matchesCategory) return false
      if (!normalized) return true
      const searchable = [
        supplier.shopName.en,
        supplier.shopName.hi,
        supplier.area.en,
        supplier.area.hi,
        supplier.pinCode,
      ]
        .join(' ')
        .toLowerCase()
      return searchable.includes(normalized)
    })
  }, [query, selectedCategory])

  const handleOpenConnect = (supplier, event) => {
    openerRef.current = event?.currentTarget ?? null
    setModalError(null)
    setModalSupplier(supplier)
    setMessage('')
  }

  const handleSubmitConnect = async (event) => {
    event.preventDefault()
    if (!modalSupplier || sending) return
    setSending(true)
    setModalError(null)
    try {
      // Only mark the supplier as contacted once the request has been saved.
      await submitLead('connect', {
        supplierId: modalSupplier.id,
        message: message.trim(),
        area: query.trim(),
      })
      setSentIds((prev) => (prev.includes(modalSupplier.id) ? prev : [...prev, modalSupplier.id]))
      setModalSupplier(null)
      setMessage('')
    } catch (error) {
      setModalError(error instanceof LeadsNotConfiguredError ? 'not-configured' : 'failed')
    } finally {
      setSending(false)
    }
  }

  const handleNotify = async () => {
    if (sending) return
    setSending(true)
    setNotifyError(null)
    try {
      await submitLead('notify-area', { area: query.trim(), category: selectedCategory })
      setNotifySubmitted(true)
    } catch {
      setNotifyError('failed')
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="customers"
      aria-labelledby="discovery-heading"
      className="scroll-mt-20 border-b border-border bg-muted/40 py-16 sm:py-20"
    >
      <div className="page-container space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2
              id="discovery-heading"
              className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              {discovery.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {discovery.subtitle}
            </p>
          </div>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Lock className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{discovery.privacyNote}</span>
          </p>
        </div>

        {/* Search & Category Chips */}
        <div className="space-y-4">
          <div className="max-w-md space-y-1.5">
            <label htmlFor="supplier-search" className="text-sm font-semibold text-foreground">
              {discovery.searchLabel}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="supplier-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setNotifySubmitted(false)
                }}
                placeholder={discovery.searchPlaceholder}
                className="h-11 bg-background pl-9"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label={discovery.heading}>
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={cn(
                'min-h-10 cursor-pointer rounded-full border px-4 text-xs font-semibold outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                selectedCategory === 'all'
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:bg-secondary',
              )}
            >
              {discovery.allCategories}
            </button>
            {LAUNCH_CATEGORIES.map((cat) => {
              const selected = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={selected}
                  className={cn(
                    'min-h-10 cursor-pointer rounded-full border px-4 text-xs font-semibold outline-none transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-foreground hover:bg-secondary',
                  )}
                >
                  {cat[language]?.name ?? cat.en.name}
                </button>
              )
            })}
          </div>
        </div>

        {/* Results Grid or Empty State */}
        <p className="text-xs font-medium text-muted-foreground">{discovery.sampleNote}</p>

        {filteredSuppliers.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
            {filteredSuppliers.map((supplier) => {
              const isSent = sentIds.includes(supplier.id)
              return (
                <Card
                  key={supplier.id}
                  className="flex flex-col justify-between gap-4 border-border bg-card p-5 shadow-brand sm:p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-brand-navy dark:text-brand-orange-light">
                          <Store className="size-5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-lg font-bold text-foreground">
                            {supplier.shopName[language] ?? supplier.shopName.en}
                          </h3>
                          <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              {supplier.area[language] ?? supplier.area.en} · {supplier.pinCode}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {supplier.categories.map((catId) => (
                        <Badge key={catId} variant="secondary">
                          {categoryNameMap[catId]}
                        </Badge>
                      ))}
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {supplier.description[language] ?? supplier.description.en}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                    {isSent ? (
                      <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy dark:text-foreground">
                        <CheckCircle2
                          className="size-4 shrink-0 text-brand-orange-dark dark:text-brand-orange-light"
                          aria-hidden="true"
                        />
                        <span>{discovery.modal.sentMessage}</span>
                      </p>
                    ) : (
                      <Button
                        type="button"
                        onClick={(event) => handleOpenConnect(supplier, event)}
                        className="min-h-11 bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90 sm:min-h-9"
                      >
                        {discovery.connectBtn}
                      </Button>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="border-border bg-card p-6 text-center shadow-brand sm:p-8">
            <p className="font-display text-lg font-bold text-foreground">{discovery.emptyTitle}</p>
            <p className="mt-1 text-sm text-muted-foreground">{discovery.emptyBody}</p>
            {notifySubmitted ? (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-foreground">
                <CheckCircle2 className="size-4 text-brand-orange-dark dark:text-brand-orange-light" aria-hidden="true" />
                <span>{discovery.notifySuccess}</span>
              </p>
            ) : (
              <div className="mt-5">
                {notifyError && (
                  <p role="alert" className="mb-3 text-sm font-medium text-destructive">
                    {discovery.sendFailed}
                  </p>
                )}
                <Button
                  type="button"
                  disabled={sending}
                  onClick={handleNotify}
                  className="min-h-11 sm:min-h-9"
                >
                  {discovery.notifyBtn}
                </Button>
              </div>
            )}
          </Card>
        )}
      </div>

      {/* Connect Request Modal */}
      {modalSupplier && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="connect-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalSupplier(null)
          }}
        >
          <Card className="max-h-[90dvh] w-full max-w-md overflow-y-auto border-border bg-card p-5 shadow-brand sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="connect-modal-title"
                  className="font-display text-lg font-bold text-foreground"
                >
                  {discovery.modal.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {modalSupplier.shopName[language] ?? modalSupplier.shopName.en}
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setModalSupplier(null)}
                aria-label={discovery.modal.cancel}
                className="size-9 shrink-0"
              >
                <X className="size-4" />
              </Button>
            </div>

            <form onSubmit={handleSubmitConnect} className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="connect-message" className="text-sm font-semibold text-foreground">
                  {discovery.modal.description}
                </label>
                <textarea
                  id="connect-message"
                  ref={messageRef}
                  rows={3}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={discovery.modal.placeholder}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                />
                <p className="text-right text-xs text-muted-foreground">
                  {message.length}/{MAX_MESSAGE_LENGTH} {discovery.modal.charCount}
                </p>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setModalSupplier(null)}
                >
                  {discovery.modal.cancel}
                </Button>
                <Button
                  type="submit"
                  disabled={sending}
                  className="bg-brand-orange-dark text-white hover:bg-brand-orange-dark/90"
                >
                  {discovery.modal.submit}
                </Button>
              </div>

              {modalError && (
                <p role="alert" className="text-sm font-medium text-destructive">
                  {discovery.sendFailed}
                </p>
              )}
            </form>
          </Card>
        </div>
      )}
    </section>
  )
}

