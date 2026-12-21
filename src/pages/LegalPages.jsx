import { ArrowLeft } from 'lucide-react'
import { Card } from '@/components/ui/card'

export const LEGAL_PAGE_PATHS = ['/privacy', '/terms', '/account-deletion']

const CONTACT_EMAIL = 'support@supplymarg.com'
const LAST_UPDATED = '[Add date before launch]'
const OPERATOR = 'iTechpanel LLP'

const PAGES = {
  '/privacy': {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Who we are',
        body: [
          `Supply Marg is operated by ${OPERATOR} ("we", "us"). This policy explains what personal data the Supply Marg app and website collect, why, and what rights you have over it.`,
          `Registered address: [add registered address]. Grievance officer: [name, email, phone].`,
        ],
      },
      {
        heading: 'Information we collect',
        body: [
          'Account details: name, mobile number, city or area, and business type (for suppliers and customers).',
          'Delivery records: the products, quantities, dates and status of daily deliveries that suppliers and customers enter in the app.',
          'Billing details: monthly bill amounts, payment status, and UPI QR codes that a supplier chooses to share. Supply Marg does not process or store card or bank details.',
          'Enquiry details: anything you type into the contact, connect or notify forms on this website.',
          'Device and usage data: app version, device type, and crash reports, used to keep the app working.',
        ],
      },
      {
        heading: 'How we use it',
        body: [
          'To provide the app: record deliveries, create bills, and show payment status.',
          'To connect customers with suppliers when a customer asks to connect.',
          'To respond to your enquiries and send service messages.',
          'To fix bugs, keep the service secure, and improve it.',
          'We do not sell your personal data and do not use it for advertising.',
        ],
      },
      {
        heading: 'Who sees your data',
        body: [
          'A supplier sees the customers and delivery records they add. A customer sees the supplier they connect with and their own delivery and bill history.',
          'Service providers that host our servers, send messages, or provide analytics process data only on our instructions.',
          'We may disclose data if the law requires it.',
        ],
      },
      {
        heading: 'How long we keep it',
        body: [
          'We keep account and delivery records while your account is active. When you delete your account, we delete or anonymise your personal data within [30] days, except records we must keep for tax, accounting or legal reasons.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You can access, correct, or ask us to delete your personal data, and withdraw consent for optional uses. Under India\u2019s Digital Personal Data Protection Act, 2023, you can also raise a complaint with us first and then with the Data Protection Board.',
          `To exercise these rights, email ${CONTACT_EMAIL} from your registered mobile number, or use the steps on the Account deletion page.`,
        ],
      },
      {
        heading: 'Children',
        body: ['Supply Marg is not intended for children under 18. Do not create an account for a child.'],
      },
      {
        heading: 'Security',
        body: [
          'We use encryption in transit and access controls on our systems. No service is perfectly secure, so please keep your phone and login details protected.',
        ],
      },
      {
        heading: 'Changes to this policy',
        body: ['We will post changes on this page and update the date above. Material changes will be notified in the app.'],
      },
    ],
  },
  '/terms': {
    title: 'Terms of Use',
    sections: [
      {
        heading: 'Using Supply Marg',
        body: [
          `By using the Supply Marg app or website, you agree to these terms. ${OPERATOR} provides the service.`,
          'You must provide accurate information and keep your login details confidential. You are responsible for activity on your account.',
        ],
      },
      {
        heading: 'Your content',
        body: [
          'You are responsible for the delivery, billing and customer data you enter. Make sure you have the right to share customer information with us.',
          'Do not use Supply Marg for unlawful activity, to send spam, or to interfere with the service.',
        ],
      },
      {
        heading: 'Payments between suppliers and customers',
        body: [
          'Supply Marg helps record bills and payment status. Payments are made directly between customer and supplier, usually by UPI. We are not a party to those payments and do not guarantee them.',
        ],
      },
      {
        heading: 'Plans and free use',
        body: [
          'Customers use Supply Marg free of charge. Supplier plans, limits and prices are shown on the pricing section and may change with notice. Trial terms are shown at the point of sign-up.',
        ],
      },
      {
        heading: 'Sample listings',
        body: [
          'Supplier listings and prices shown on the website may be samples for preview only. They are not offers from those businesses.',
        ],
      },
      {
        heading: 'Availability and liability',
        body: [
          'We work to keep the service available but do not guarantee uninterrupted access. To the extent permitted by law, our liability is limited to the fees you paid us in the 12 months before a claim.',
        ],
      },
      {
        heading: 'Ending use',
        body: [
          'You can stop using Supply Marg at any time and delete your account using the Account deletion page. We may suspend accounts that break these terms.',
        ],
      },
      {
        heading: 'Governing law',
        body: ['These terms are governed by the laws of India. Courts at [city] have jurisdiction.'],
      },
      {
        heading: 'Contact',
        body: [`Questions about these terms: ${CONTACT_EMAIL}.`],
      },
    ],
  },
  '/account-deletion': {
    title: 'Delete your account',
    sections: [
      {
        heading: 'Delete from the app',
        body: [
          'Open the Supply Marg app, go to [Profile > Settings > Delete account], and confirm. [Confirm the exact menu path with the app team before launch.]',
        ],
      },
      {
        heading: 'Request by email',
        body: [
          `If you cannot open the app, email ${CONTACT_EMAIL} from the mobile number linked to your account. Use the subject line "Delete my Supply Marg account" and include your name and city so we can find your account.`,
          'We may ask you to verify your number before we act on the request.',
        ],
      },
      {
        heading: 'What gets deleted',
        body: [
          'Your profile, mobile number, city and business details are deleted or anonymised.',
          'Delivery and bill records linked to your account are deleted, except records we must keep for tax, accounting or legal reasons. Those records are kept only for the period the law requires.',
        ],
      },
      {
        heading: 'How long it takes',
        body: [
          'We complete deletion within [30] days of a verified request and confirm by email once it is done.',
        ],
      },
      {
        heading: 'If you are a supplier',
        body: [
          'Customers linked to your account will lose access to their delivery and bill history in Supply Marg. Export or settle any outstanding bills before you delete your account.',
        ],
      },
    ],
  },
}

export function LegalPage({ path }) {
  const page = PAGES[path]
  if (!page) return null

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="page-container flex h-16 items-center justify-between gap-4">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Supply Marg</span>
          </a>
          <nav aria-label="Legal pages" className="hidden gap-4 text-sm font-medium text-muted-foreground sm:flex">
            {LEGAL_PAGE_PATHS.map((p) => (
              <a
                key={p}
                href={p}
                aria-current={p === path ? 'page' : undefined}
                className={p === path ? 'font-semibold text-foreground' : 'hover:text-foreground'}
              >
                {PAGES[p].title}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="page-container py-10 sm:py-14">
        <article className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{page.title}</h1>
            <p className="text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>
          </div>

          <Card className="gap-0 space-y-8 border-border bg-card p-6 shadow-brand sm:p-8">
            {page.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display text-lg font-bold text-foreground">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-muted-foreground sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </Card>

          <p className="text-xs text-muted-foreground">
            This page is a draft until it has been reviewed by counsel. Bracketed items must be completed before publishing.
          </p>
        </article>
      </main>
    </div>
  )
}
