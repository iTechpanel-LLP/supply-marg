import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { buildFallbackMailto, submitLead } from '@/lib/leads'

export function ProductRequestForm({ copy }) {
  const { categories } = copy
  const [form, setForm] = useState({ name: '', unit: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendFailed, setSendFailed] = useState(false)

  const handleChange = (field) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (sendFailed) {
      setSendFailed(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.name.trim()) {
      setErrors({ name: categories.requestNameError })
      return
    }

    setSending(true)
    setSendFailed(false)

    try {
      // Show success only once the request is actually saved.
      await submitLead('product-request', { name: form.name.trim(), unit: form.unit.trim() })
      setSubmitted(true)
      setForm({ name: '', unit: '' })
    } catch {
      setSendFailed(true)
    } finally {
      setSending(false)
    }
  }

  const fallbackHref = buildFallbackMailto(categories.requestHeading, [
    `Item: ${form.name}`,
    `Unit: ${form.unit}`,
  ])

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold text-foreground">
          {categories.requestHeading}
        </h3>
        <p className="text-sm text-muted-foreground">{categories.requestSubtitle}</p>
      </div>

      {submitted ? (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
            {categories.requestSuccess}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSubmitted(false)
              setSendFailed(false)
              setErrors({})
            }}
          >
            {categories.requestAnother ?? 'Add another'}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <div className="space-y-1">
            <label htmlFor="request-item-name" className="text-sm font-medium text-foreground">
              {categories.requestName}
            </label>
            <Input
              id="request-item-name"
              value={form.name}
              onChange={handleChange('name')}
              disabled={sending}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'request-item-name-error' : undefined}
            />
            {errors.name && (
              <p id="request-item-name-error" className="text-xs text-destructive">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label htmlFor="request-item-unit" className="text-sm font-medium text-foreground">
              {categories.requestUnit}
            </label>
            <Input
              id="request-item-unit"
              value={form.unit}
              onChange={handleChange('unit')}
              disabled={sending}
            />
          </div>

          <div className="flex items-end">
            <Button type="submit" disabled={sending} className="w-full sm:w-auto">
              {categories.requestSubmit}
            </Button>
          </div>

          {sendFailed && (
            <p role="alert" className="text-sm text-destructive sm:col-span-3">
              {categories.requestError}{' '}
              <a href={fallbackHref} className="underline underline-offset-4">
                {categories.requestEmailLink}
              </a>
            </p>
          )}
        </form>
      )}
    </div>
  )
}
