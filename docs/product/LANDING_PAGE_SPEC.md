# Supply Marg: Landing Page Build Spec (v0.1)

Source: the `supply-marg-api` repository (branch `main`, commit `1242fb4`), its README, Prisma schema, and controllers. Where a feature is backed by an API module, it's listed as such. Items marked **Confirm** need a product decision before copy is finalised.

## 1. What the product is (as the API describes it)

The API repository is named **Daily Delivery** in its README. It's a system for small daily-delivery businesses (milk, newspaper, water cans, tiffin) to keep delivery records, billing, and payment records for regular customers, instead of notebooks or spreadsheets. The README's target users are milk suppliers, newspaper vendors, water-can suppliers, tiffin and service providers, and any business that delivers items daily to regular customers.

**Decided:** the product name is **Supply Marg**. The API README still says Daily Delivery; treat that as a leftover and rename it in the repo docs. The landing page uses Supply Marg only.

## 2. Audiences

The system has three user types, plus an internal admin team.

| Audience | Role in system | Who they are |
|---|---|---|
| Supplier (owner) | `supplier` customer role | The business owner who delivers daily |
| Customer | `customer` role | A household or business that receives regular deliveries |
| Delivery staff | Supplier staff, linked to a supplier | A helper who does the deliveries for a supplier |
| Admin | Internal admin users | Supply Marg team: manages suppliers, plans, billing, support |

The admin panel does not belong on the landing page.

## 3. Page structure

Build as one scrolling page, in this order.

### 3.1 Navigation bar
- Logo (Supply Marg)
- Links: Features · For Suppliers · For Customers · Pricing · FAQ · Contact
- Language toggle: English / हिन्दी (the API supports Hindi for plan names, descriptions, and feature lists)
- Primary button: **Get the app** (scrolls to download section)

### 3.2 Hero
- Headline (suggested): **Daily deliveries, billed and tracked in one app.**
- Sub-headline: Milk, newspaper, water and tiffin suppliers can record every delivery, send monthly bills, and track payments without a notebook.
- Two CTAs: **Start as a supplier** (primary) and **Join as a customer** (secondary)
- Visual: phone mockup showing today's route with delivered and skipped marks, plus one monthly bill card.
- Small trust line: "Built for milk, newspaper, water and tiffin businesses in India."

### 3.3 Problem strip
Three short points, each with an icon:
1. **Missed entries:** delivery notes get lost in notebooks.
2. **Billing mistakes:** monthly totals are worked out by hand.
3. **Pending dues:** nobody is sure who has paid.

Each point should map to a feature below. The README uses this framing.

### 3.4 Feature tabs (by audience)

Use three tabs. Each tab shows 6 feature cards.

**For suppliers**
1. **Customer management:** add customers, store address and phone, set each customer's routes and default quantities, keep an active or inactive list.
   - Backed by: supplier customers API, customer detail and status.
2. **Connect with customers:** send an invite or request, and customers accept inside the app.
   - Backed by: supplier customer requests and invites.
3. **Product list with prices and images:** add deliverable items with prices and photos.
   - Backed by: supplier items and deliverable items APIs.
4. **Daily delivery entry:** record quantity per customer per day, mark skipped days, and correct mistakes.
   - Backed by: deliveries API, delivery correction.
5. **Routes and shifts:** split customers into routes and morning or evening shifts, then start and finish dispatch.
   - Backed by: supplier routes, delivery shifts, route dispatch APIs.
6. **Monthly bills and payments:** generate bills, share your UPI ID or QR code with customers, confirm payments received, and track dues.
   - Backed by: payments and payment-correction APIs, supplier payment settings.

Add a second row on suppliers' tab, or a separate "More for suppliers" strip:
- **Delivery staff:** invite staff, assign routes, and see who has done what.
- **Reports and analytics:** supplier reports and daily analytics.
- **Reviews:** customers rate you; you can reply.
- **Business settings:** set your business details for bills.
- **Support tickets:** raise a ticket with Supply Marg.

**For customers**
1. **Find your supplier:** search suppliers near you, and send a connection request. Connecting also sends the supplier a lead (see section 9).
   - Backed by: customer search-suppliers API, supplier profile.
2. **See every delivery:** daily delivery log, monthly summary, and items delivered.
   - Backed by: customer delivery logs, monthly view, delivered items.
3. **Bills and statement:** monthly bill, billing ledger, downloadable statement.
   - Backed by: customer billing overview, ledger, statement.
4. **Pay online or record payment:** pay your bill in the app, see payment history.
   - Backed by: customer payment and payment history APIs.
5. **Correct a payment:** request a correction if a payment is wrong, and track its review.
   - Backed by: payment correction review.
6. **Notifications and reviews:** get delivery and bill alerts, and review your supplier.
   - Backed by: notifications, supplier reviews.

**For delivery staff**
1. **Your route in one screen:** see only the customers assigned to you.
   - Backed by: route customers, assigned suppliers, delivery shift APIs.
2. **Mark deliveries:** delivered or skipped, with a reason.
   - Backed by: dispatch customer items, delivery status.
3. **Update customer location:** save a customer's location while on the route.
   - Backed by: route customer location update.
4. **Start and finish the route:** log when the round starts and ends.
   - Backed by: route dispatch start and finish.
5. **Your delivery log:** view past deliveries.
   - Backed by: supplier delivery logs.

### 3.5 How it works (suppliers)
Three steps with numbers:
1. **Sign up with your mobile number:** verify with OTP, then complete your business profile.
2. **Add your customers and products:** add each customer, their route, and what they receive.
3. **Deliver, record, bill:** mark deliveries each day, share your UPI QR, and confirm payments when they arrive.

The README calls out that this keeps records accurate and saves time at month-end. Use that as the sub-line.

### 3.6 How it works (customers)
1. **Find your supplier** and send a request.
2. **Get your daily deliveries** and see them in the app.
3. **Pay your monthly bill** in the app or record a payment.

### 3.7 Pricing
- Plans are managed by Supply Marg admin in the database. The API supports:
  - **Billing cycles:** monthly and yearly.
  - **Trial plans**, with a trial length in days.
  - **Limits per plan:** maximum customers and maximum supplier staff. Unlimited is an option.
  - **Recommended** flag, which should highlight one plan.
  - **Feature lists** in English and Hindi.
  - **Sale prices** for monthly and yearly, shown next to the regular price.
  - **Currency:** INR.
- Build the pricing section by fetching plans from the API, not from hard-coded numbers. Show the trial badge, the recommended badge, the regular price, the sale price (struck through), and the customer and staff limits.
- Show a "Start free trial" CTA only on plans where `isTrial` is true.
- Build a yearly and monthly toggle if both cycles exist.

**Confirm:** the actual price points and whether a free trial is offered on launch.

**Decided:** only suppliers pay Supply Marg (subscription plans). Customers never pay Supply Marg, so the pricing section is for suppliers only. Customers do not see plan prices.

### 3.8 Languages
- Add an English / हिन्दी switch on the whole page.
- Copy for every section needs a Hindi version before launch. Supply Marg already provides Hindi for plans and the onboarding flow.

### 3.9 Trust and security
Show three short points:
- OTP sign-in with your mobile number.
- Payments go straight from customer to supplier; Supply Marg never holds the money.
- Every payment has a record: pending, confirmed or denied, with a reason if denied.
- Account deletion available in the app.

**Confirm:** do not claim certifications, bank-grade security, or data-location statements until the team confirms them. The API has no such claims in the repository.

### 3.10 App download
- Buttons for **Google Play** and **App Store**, with a QR code.
- Mobile app link placeholders until the store listings are live.

**Confirm:** whether the mobile app is live on both stores.

### 3.11 FAQ
Use the FAQ module content from the API (frontend FAQ endpoint). Suggested starter questions if the module is empty:
1. Who can use Supply Marg?
2. Do customers need to pay the app?
3. How does a supplier add a customer?
4. Can my delivery staff use the app?
5. How are bills calculated?
6. How do I correct a wrong entry or payment?
7. Is Hindi supported?
8. How do I delete my account?

### 3.12 Contact and footer
- Contact form (name, phone, business type, city, message). Submit to a lead endpoint.
- The API has a customer-leads module, so a landing-page enquiry can create a lead for the admin team. Use the existing lead flow, not a new one.
- Footer: Privacy Policy · Terms · Account deletion · Support · Social links.
- Account deletion must be linked from the page. The API has an account-deletion request flow, and app stores require a public deletion link.

## 4. Design and brand

- **Colours:** Navy `#04295A`, Orange `#E9570D`, White `#FFFFFF`, plus the darker orange `#C44708` for text and buttons on white (contrast 4.9:1 with white text). This is the colour set used in the Supply Marg design repo.
- **Fonts:** use the font set in the design repo; check the Hindi fallback renders.
- **Buttons:** orange primary on navy or white backgrounds; navy outline secondary.
- **Imagery:** real photos of milk cans, newspapers and delivery routes work better than stock. Use the phone mockup for the hero.
- **Mobile first:** the audience uses phones. Sticky bottom CTA on mobile: **Get the app**.
- **Accessibility:** WCAG AA contrast, visible focus rings, alt text on all images, headings in order, and reduced-motion respect for any animation.

## 5. Technical notes for the landing page build

- **Frontend:** the design repo is React + Vite + Tailwind v4 + shadcn/ui. Reuse its `Card`, `Badge`, `Button`, and `Separator` components.
- **Data:** fetch pricing from `GET /subscription-plans` (frontend endpoint), FAQs from the FAQ frontend endpoint, and onboarding slides if they're reused on the page. Public endpoints need no login. **Confirm** the exact public route paths, since the controllers use a shared `Controller` decorator per module.
- **Lead capture:** submit the contact form to the existing customer-leads endpoint.
- **SEO:** one `<h1>`, meta title and description in English and Hindi, Open Graph image, `hreflang` for both languages, and a sitemap entry.
- **Analytics:** track clicks on **Get the app**, **Start as a supplier**, **Join as a customer**, and each plan's CTA.
- **Performance:** lazy-load below-the-fold images; keep the hero under 200 KB.
- **Deployment:** the API README mentions deployment docs (not in the repo). The landing page can deploy separately from the API.

## 6. Copy checklist before launch

- [ ] One product name used everywhere (Supply Marg or Daily Delivery)
- [ ] Final price points and trial terms
- [ ] English and Hindi copy for every section
- [ ] App store links live
- [ ] Privacy policy, terms, and account-deletion link
- [ ] FAQ content approved
- [ ] Lead form routed to the right team
- [ ] Analytics events wired

## 7. Open questions

1. Trial and launch prices: which plans and price points go live at launch?
2. Store listings: is the app live on Google Play and the App Store?
3. Business scope: decided. Launch is multi-category, not milk only. Suppliers sell mixed daily items: dairy (milk, lassi, chaas, butter, paneer), bread and pav, bananas, tender coconut, puja flowers, and others. Newspaper, water and tiffin are not confirmed yet.
4. Supplier discovery: decided. Public search, with a lead created when a customer connects (see section 9).
5. UTR field: the payment record has no UTR field yet. Customers currently have only remarks and attachments to enter a reference. Add a UTR field to the payment model before launch.

## 8. Launch scope: product categories (decided)

Launch is multi-category. One supplier can sell many kinds of daily item to the same customer. The landing page should say "milk, bread, dairy, fruit, flowers and more," not "milk delivery."

Sample supplier catalogue supplied by the team (name, unit, price in INR):

| Item | Unit | Price |
|---|---|---|
| Fresh Puja Flowers | Packet | 30.00 |
| Fresh Tender Coconut | Pcs | 60.00 |
| Fresh Bananas | Kg | 60.00 |
| Fresh Pav (6 pc) | Packet | 35.00 |
| Fresh Multigrain Bread | Packet | 65.00 |
| Sweet Lassi (200 ml) | Bottle | 40.00 |
| Fresh Buttermilk / Chaas (500 ml) | Bottle | 40.00 |
| Salted Butter (100 g) | Packet | 66.00 |
| Fresh Paneer (200 g) | Packet | 80.00 |
| Fresh Full Cream Milk | (unit not supplied) | (price not supplied) |

Notes for the developer and landing page:
- The API's deliverable item already has name, unit (free text, e.g. "packets", "kg", "pieces"), price and image. This matches the sample. Units such as Packet, Pcs, Bottle and Kg should be picked from a list, not typed freely. **Confirm** this with the developer.
- Sample names contain repeated text and a description inside the name (e.g. "Fresh Buttermilk (Chaas) (500ml)"). Split the size into its own field.
- Price is per unit, so the landing page can show "from ₹30" style examples, without a single "milk price" claim.
- Category list to show on the page: Dairy, Bakery, Fruits and vegetables, Flowers and puja, Beverages. **Confirm** the exact category names.

## 9. Supplier discovery and lead flow (decided)

Discovery is public. Customers can search for suppliers, and connecting creates a lead for that supplier.

### 9.1 Customer journey
1. Customer opens **Find a supplier**, enters their location or pin code, and optionally filters by category (dairy, bakery, fruit, flowers, etc.).
2. Results show the supplier's shop name, categories, service area, and a short description. No contact details are shown until the customer connects.
3. Customer taps **Connect**, optionally adds a short message (for example "I want 1 litre milk daily from 7 am"), and submits.
4. Customer sees "Request sent. The supplier will contact you."

### 9.2 What the system does
- Sending a connect request creates a **connection request** (pending) between customer and supplier. The API already supports this (send request, respond request, request statuses: pending, accepted, rejected, cancelled).
- The same action creates a **lead** for that supplier (customer leads module, status `unread`, with the customer's message). The API already supports customer lead creation and supplier lead list, detail, and status update (`unread` / `read`, with a contacted time).
- The supplier sees the lead in their app. Marking it read or contacted is manual.
- If the supplier accepts the connection request, the customer is linked to that supplier and can see deliveries and bills.
- If the supplier rejects it, the customer sees "Not accepting new customers right now." The lead stays on record.

### 9.3 Things the developer must implement
- **Single action, two records:** the API has separate endpoints for connection requests and customer leads. Nothing links them today. The connect action must create both, or the lead must be generated from the connection request. **Confirm** which record is the source of truth.
- **Duplicate prevention:** one open request per customer and supplier. A second tap shows the existing status.
- **Lead visibility:** the plan model has a flag for whether a supplier plan can view lead details. Decide whether leads without that plan show only a count, or the full message. **Confirm** this.
- **Contact details:** share phone number only after the supplier accepts, not on search results. This protects supplier privacy and reduces spam.
- **Abuse control:** rate-limit connect requests per customer per day, and let suppliers block a customer.
- **Location:** search needs the supplier's service area and the customer's location (the customer profile stores latitude and longitude). Use radius or pin-code match, as set by the supplier.

### 9.4 Landing page copy
- Section heading: **Find a supplier near you**
- Sub-text: Search by area and category, connect in one tap, and your supplier gets your request right away.
- Empty state: "No suppliers in your area yet. Tell us where you are and we will notify you when one joins."
- The empty state creates a lead for the admin team with the customer's area.

### 9.5 Lead flow for the admin team
- New suppliers and new customer leads appear in the admin panel's Customer Leads module (already in the API).
- Admin can follow up with a lead and update its status.
