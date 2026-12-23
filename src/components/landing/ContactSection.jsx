import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { track } from '@vercel/analytics'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useClientValue } from '@/hooks/useClientValue'
import { BUSINESS, telHref } from '@/lib/business'
import { buildFallbackMailto, LeadsNotConfiguredError, submitLead } from '@/lib/leads'

export function ContactSection({ copy, language }) {
  // Without JavaScript the form cannot reach the leads service, so it stays off until it can.
  const ready = useClientValue(() => true, false)
  const { contact } = copy
  const [form, setForm] = useState({
    name: '',
    phone: '',
    businessType: 'dairy',
    city: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(null)
  const pendingFocusIdRef = useRef(null)

  useEffect(() => {
    if (!pendingFocusIdRef.current) return
    const target = document.getElementById(pendingFocusIdRef.current)
    pendingFocusIdRef.current = null
    target?.focus()
  }, [errors])

  const handleChange = (field) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    // Hidden field that people never see; only bots fill it in.
    if (new FormData(event.currentTarget).get('website')) {
      setSubmitted(true)
      return
    }
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = contact.requiredError
    if (!form.city.trim()) nextErrors.city = contact.requiredError
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length !== 10) {
      nextErrors.phone = contact.phoneError
    }

    if (Object.keys(nextErrors).length > 0) {
      pendingFocusIdRef.current = nextErrors.name
        ? 'contact-name'
        : nextErrors.phone
          ? 'contact-phone'
          : 'contact-city'
      setErrors(nextErrors)
      return
    }

    setSending(true)
    setSendError(null)
    try {
      // Show success only once the enquiry is actually saved.
      await submitLead('contact', {
        ...form,
        name: form.name.trim(),
        city: form.city.trim(),
        message: form.message.trim(),
        phone: digits,
      })
      track('lead_sent')
      setSubmitted(true)
    } catch (error) {
      setSendError(error instanceof LeadsNotConfiguredError ? 'not-configured' : 'failed')
    } finally {
      setSending(false)
    }
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrors({})
    setSendError(null)
    setForm({ name: '', phone: '', businessType: 'dairy', city: '', message: '' })
  }

  const fallbackHref = buildFallbackMailto(contact.heading, [
    `Name: ${form.name}`,
    `Mobile: +91 ${form.phone}`,
    `City: ${form.city}`,
    `Business: ${form.businessType}`,
    form.message,
  ])

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-10 sm:py-14"
    >
      <div className="page-container">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="bg-night flex flex-col justify-between gap-8 rounded-3xl p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
            <div className="space-y-3">
              <h2 id="contact-heading" className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {contact.heading}
              </h2>
              <p className="text-base leading-relaxed text-white/75">{contact.subtitle}</p>
            </div>

            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:support@supplymarg.com"
                  className="glass glass-night glass-press flex min-h-16 items-center gap-3 rounded-2xl p-3 text-sm font-semibold break-all focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:text-base"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange-dark">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  support@supplymarg.com
                </a>
              </li>
              <li className="flex gap-3 px-3 text-sm text-white/75 sm:text-base">
                <span className="inline-flex size-10 shrink-0 items-center justify-center">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <address className="not-italic">
                  <span className="block font-semibold text-white">{language === 'hi' ? 'संचालन कार्यालय' : 'Operating office'}</span>
                  {BUSINESS.operatingAddress}
                </address>
              </li>
              {BUSINESS.phone && (
                <li>
                  <a href={telHref(BUSINESS.phone)} className="flex min-h-11 items-center gap-3 rounded-2xl px-3 text-sm text-white/75 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:text-base">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    {BUSINESS.phone}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              {submitted ? (
                <div role="status" className="space-y-4 py-6 text-center">
                  <div className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-brand-orange-soft text-brand-navy dark:bg-secondary dark:text-brand-orange-light">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {contact.successTitle}
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-muted-foreground">
                    {contact.successBody}
                  </p>
                  <div className="pt-2">
                    <Button type="button" variant="outline" onClick={handleReset}>
                      {contact.anotherBtn}
                    </Button>
                  </div>
                </div>
              ) : (
                <form method="post" onSubmit={handleSubmit} noValidate className="space-y-4">
                  <noscript>
                    <p className="text-sm font-semibold">Turn on JavaScript to send this form, or email support@supplymarg.com.</p>
                  </noscript>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-sm font-semibold text-foreground">
                        {contact.nameLabel}
                        <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>
                      </label>
                      <Input
                        id="contact-name"
                        name="name"
                          autoComplete="name"
                        value={form.name}
                        onChange={handleChange('name')}
                        placeholder={contact.namePlaceholder}
                        className="h-12"
                        required
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-xs font-medium text-destructive">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="text-sm font-semibold text-foreground">
                        {contact.phoneLabel}
                        <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>
                      </label>
                      <div className="flex">
                        <span className="inline-flex h-12 items-center rounded-l-xl border border-r-0 border-input bg-muted px-3 text-sm font-semibold text-muted-foreground">
                          +91
                        </span>
                        <Input
                          id="contact-phone"
                          name="phone"
                                autoComplete="tel-national"
                          type="tel"
                          inputMode="tel"
                          maxLength={10}
                          value={form.phone}
                          onChange={handleChange('phone')}
                          placeholder={contact.phonePlaceholder}
                          className="h-12 rounded-l-none"
                          required
                          aria-invalid={errors.phone ? true : undefined}
                          aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        />
                      </div>
                      {errors.phone && (
                        <p id="contact-phone-error" className="text-xs font-medium text-destructive">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-business"
                        className="text-sm font-semibold text-foreground"
                      >
                        {contact.businessLabel}
                      </label>
                      <select
                        id="contact-business"
                        name="businessType"
                        value={form.businessType}
                        onChange={handleChange('businessType')}
                        className="h-12 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        {contact.businessOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-city" className="text-sm font-semibold text-foreground">
                        {contact.cityLabel}
                        <span className="ml-0.5 text-destructive" aria-hidden="true">*</span>
                      </label>
                      <Input
                        id="contact-city"
                        name="city"
                          autoComplete="address-level2"
                        value={form.city}
                        onChange={handleChange('city')}
                        placeholder={contact.cityPlaceholder}
                        className="h-12"
                        required
                        aria-invalid={errors.city ? true : undefined}
                        aria-describedby={errors.city ? 'contact-city-error' : undefined}
                      />
                      {errors.city && (
                        <p id="contact-city-error" className="text-xs font-medium text-destructive">{errors.city}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-sm font-semibold text-foreground"
                    >
                      {contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      autoComplete="off"
                      rows={4}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder={contact.messagePlaceholder}
                      className="w-full rounded-xl border border-input bg-background px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={!ready || sending}
                      className="min-h-12 w-full bg-brand-orange-dark text-white shadow-brand hover:bg-brand-orange-dark/90"
                    >
                      {sending ? contact.submitting : contact.submit}
                    </Button>

                    {sendError && (
                      <div role="alert" className="space-y-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-foreground">
                        <p>{contact.sendFailed}</p>
                        {sendError && (
                          <a href={fallbackHref} className="inline-flex min-h-11 items-center font-semibold text-brand-navy underline underline-offset-4 dark:text-brand-orange-light">
                            {contact.emailInstead}
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

