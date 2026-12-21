# Supply Marg: Design Spec for Developers (v0.1)

Companion documents in this repo:
- `docs/design/design-system.html`: the visual reference. Open it in a browser. It shows every colour, type style, component, and contrast result.
- `docs/product/LANDING_PAGE_SPEC.md`: what the landing page contains and how each section maps to the API.

This spec says how to build it. The HTML page shows what it looks like.

## 1. Scope

Covers the design tokens, theme setup, components, and the screens to build first:

1. Landing page (public, English and Hindi)
2. Customer: connect to a supplier, delivery log, bill and payment
3. Supplier: payment setup (UPI ID and QR), confirm or deny payment, customer card
4. Delivery staff: today's route, mark delivered or skipped

Admin screens are out of scope for this version.

## 2. Tokens

Source of truth: `src/index.css`. Do not hard-code hex values in components.

### 2.1 Colour rules

| Use | Token | Value (light) | Value (dark) |
|---|---|---|---|
| Page background | `background` | `#FFFFFF` | `#061325` |
| Body text | `foreground` | `#04295A` | `#F4F7FB` |
| Cards | `card` | `#FFFFFF` | `#0B1E38` |
| Primary action | `primary` | `#04295A` | `#C44708` |
| Accent action | `accent` | `#C44708` | `#1A3A66` |
| Destructive | `destructive` | `#C82E1D` | `#E5483A` |
| Helper text | `muted-foreground` | `#4C5F7A` | `#96AAC6` |
| Borders | `border` | `#D7E0EC` | `#1B365A` |
| Focus ring | `ring` | `#C44708` | `#F27536` |

**Orange rule:** brand orange `#E9570D` is for the logo and decoration only. Any orange that carries text or a button label uses `#C44708`. White text on `#E9570D` fails contrast (3.6:1).

**Orange Soft rule:** `#FDF0E8` is a background only. Put navy text on it. Orange Dark on Orange Soft measures 4.4:1 and fails AA.

### 2.2 Status colours (to add)

Status colours are not yet tokens. Add them to `src/index.css` before building the payment screens:

| Status | Meaning | Badge style |
|---|---|---|
| `delivered` / `confirmed` | Done | default (navy) |
| `pending` | Waiting for supplier | accent (`#C44708`) |
| `skipped` / `paused` | Not delivered by choice | secondary |
| `denied` / `failed` | Problem | destructive |

Always show the status word with the colour. Never use colour alone.

### 2.3 Typography

| Role | Font | Size (mobile / desktop) | Weight |
|---|---|---|---|
| Display | Plus Jakarta Sans | 36 / 44 | 800 |
| H1 | Plus Jakarta Sans | 28 / 40 | 800 |
| H2 | Plus Jakarta Sans | 24 / 26 | 700 |
| H3 / money | Plus Jakarta Sans | 18 / 20 | 700 |
| Body | Inter | 16 / 16 | 400 |
| Label | Inter | 14 / 14 | 600 |
| Caption | Inter | 12 / 12 | 500 |
| Code / UTR / IDs | JetBrains Mono | 12.5 | 400 |

- Money uses the display font with `font-variant-numeric: tabular-nums` in lists.
- Minimum body size on mobile: 14px.
- Load Devanagari for Hindi. Test every screen in Hindi; text grows about 30%.

### 2.4 Spacing and radius

- Base unit 4px. Default component gap 8px.
- Mobile card padding 16px; desktop 24px.
- Section spacing 32px on app screens; 64px between landing sections.
- Radius: inputs and buttons 6px; cards 12px; badges fully round.
- One shadow only: `0 1px 2px rgba(4, 41, 90, 0.06)`.

## 3. Theme setup

- Use the `.dark` class on the root element for dark mode. Follow the device setting by default; let the user override in settings.
- Keep the same component code for both themes. Only tokens change.
- Test both themes on every screen before sign-off.

## 4. Components

Existing in `src/components/ui`: `button`, `badge`, `card`, `input`, `separator`.

Add before building the supplier dashboard: `table`, `dialog`, `toast`, `select`, `tabs`, `skeleton`, `alert`.

### 4.1 Button

- Variants: `default` (navy), `accent` (orange dark), `destructive`, `outline`, `secondary`, `ghost`, `link`.
- Sizes: `sm` (32px), `default` (36px), `lg` (44px). Mobile action buttons use `lg`.
- One primary action per screen. Everything else is outline or ghost.
- Labels start with a verb: "Confirm payment", "Mark delivered", "Connect".
- Loading: show a spinner inside the button and keep its width. Disable while loading.

### 4.2 Badge

- Variants: `default`, `accent`, `secondary`, `destructive`, `outline`.
- Map to statuses in section 2.2.

### 4.3 Input

- Label above the field. Placeholder is an example, not a label.
- Helper text below. Error text in destructive colour with the fix.
- Numeric and code fields: correct `inputMode` (`numeric`, `tel`) and mono font for UTR.
- Mobile number: 10 digits, +91 prefix shown.
- UTR: 12 digits, validate on blur, not on every key press.

### 4.4 Card

- Use for customer cards, payment records, and summary tiles.
- Card header: title (H3) and one line of description.
- Footer actions: max two buttons.

## 5. Screens

### 5.1 Landing page

Sections in order (see `LANDING_PAGE_SPEC.md` for copy and API mapping):
1. Navigation with English / हिन्दी switch and "Get the app" button
2. Hero with two CTAs: "Start as a supplier", "Join as a customer"
3. Problem strip (three points)
4. Feature tabs: Suppliers, Customers, Delivery staff
5. How it works (supplier and customer)
6. Pricing (supplier plans from the API; show trial and recommended badges)
7. Launch categories (sample catalogue)
8. Trust points
9. App download (store buttons with placeholders)
10. FAQ
11. Contact form (creates a lead)
12. Footer with privacy, terms, and account deletion

Responsive: single column below 720px. Sticky bottom bar on mobile: "Get the app".

### 5.2 Customer: find and connect

- Search: location or pin code, category chips, results list.
- Result card: shop name, categories, service area, short description. No phone number.
- Connect sheet: optional message (max 200 characters), "Send request" button.
- After sending: "Request sent. The supplier will contact you." Show status (pending, accepted, rejected).

### 5.3 Customer: bill and payment

- Bill header: month, total due (H1 money), status badge.
- Payment instructions: supplier UPI ID and QR code, copy button for UPI ID.
- Submit payment: amount (prefilled), UTR input, optional screenshot, "Submit for confirmation".
- Confirmation: "Waiting for supplier to confirm." Badge: pending.
- Denied: show the supplier's reason and a "Submit again" button.

### 5.4 Supplier: payment setup

- UPI ID field and QR code upload. Preview the QR before saving.
- Explain: "Customers pay you directly. Supply Marg does not hold this money."

### 5.5 Supplier: confirm payments

- List of pending payments: customer name, amount, UTR (mono), date, screenshot thumbnail.
- Actions per row: "Confirm" (default) and "Deny" (outline). Deny opens a dialog asking for a reason.
- Confirmed and denied payments move to history.

### 5.6 Supplier: customer card

- Name, route and shift, today's status, dues.
- Actions: "Mark delivered" (default), "Skip" (outline).

### 5.7 Delivery staff: today's route

- Full-width list in order. Each row: name, address, product and quantity, cash due.
- Large actions: "Delivered" and "Skip" with 44px height minimum.
- Skip asks for a reason (dialog with four options and "Other").
- Offline banner: "Saved on phone. Will sync when online."

## 6. States (every screen)

Build all of these:
- Loading: skeleton blocks in the muted colour. Spinner only inside buttons.
- Empty: one line of what this is, one line of next step, one button.
- Error: plain words, what happened, what to do. Show a retry button.
- Offline (staff app and supplier daily entry): queue actions and show the banner.
- Success: a short toast, auto-dismiss after 4 seconds.

## 7. Accessibility

- WCAG 2.2 AA. Normal text 4.5:1; large text 3:1.
- Focus ring visible on every interactive element (2px, 2px offset).
- Touch targets at least 44 × 44 px on mobile.
- Icon-only buttons need `aria-label`.
- Headings in order: one `h1` per page.
- Respect `prefers-reduced-motion`: turn off smooth scroll and transitions.
- Text scales to 200% without clipping.
- Images have alt text. QR codes have a text alternative with the UPI ID.

## 8. Motion

- Transitions 150–200ms, ease-out. No bounce.
- Smooth scroll only if reduced motion is not set.
- No motion on payment amounts.

## 9. Assets

- Logo: use the SVG from the brand kit. Minimum size 120px wide. Clear space equal to the height of the "S" in the logo.
- Icons: one icon set only. Stroke width consistent. Size 16 or 20px.
- Store badges: use official Google Play and App Store artwork only.
- Photos: real milk, bread and delivery photos. No stock images of people paying.

## 10. Implementation checklist

- [ ] Tokens in `src/index.css` match section 2
- [ ] Status tokens added
- [ ] Both themes tested on every screen
- [ ] Hindi tested on every screen
- [ ] Components listed in section 4 exist
- [ ] Contrast checked for any new colour pair
- [ ] Focus, touch target and reduced-motion checked
- [ ] Empty, loading, error and offline states built
- [ ] Landing page copy matches `LANDING_PAGE_SPEC.md`

## 11. Open items

1. Status colours: confirm the four statuses and their wording.
2. Store listings: confirm whether the app is live, to decide what the download buttons show.
3. Pricing display: confirm the currency format for yearly plans.
4. Brand: confirm the final logo SVG and clear-space rule.
5. Hindi copy: a Hindi translator must review every landing page section before launch.
