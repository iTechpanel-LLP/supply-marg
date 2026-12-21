import { useState, useEffect } from 'react'
import { Check, Copy, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'

const BRAND_COLORS = [
  {
    name: 'Brand Navy',
    role: 'Primary',
    token: '--color-brand-navy',
    hex: '#04295A',
    usage: 'Logo "Supply", speed lines, "Deliver Ease", primary buttons & headings.',
    textClass: 'text-white',
    bgClass: 'bg-brand-navy',
  },
  {
    name: 'Navy Light',
    role: 'Hover',
    token: '--color-brand-navy-light',
    hex: '#0D3F7D',
    usage: 'Hover states, secondary highlights & active navigation items.',
    textClass: 'text-white',
    bgClass: 'bg-brand-navy-light',
  },
  {
    name: 'Navy Dark',
    role: 'Deep',
    token: '--color-brand-navy-dark',
    hex: '#021A3B',
    usage: 'Pressed states, deep surfaces & strong visual anchors.',
    textClass: 'text-white',
    bgClass: 'bg-brand-navy-dark',
  },
  {
    name: 'Navy Soft',
    role: 'Surface',
    token: '--color-brand-navy-soft',
    hex: '#EAF0F7',
    usage: 'Tinted backgrounds, secondary badges & subtle hover fills.',
    textClass: 'text-brand-navy',
    bgClass: 'bg-brand-navy-soft border-b border-border',
  },
  {
    name: 'Brand Orange',
    role: 'Accent',
    token: '--color-brand-orange',
    hex: '#E9570D',
    usage: 'Logo "Marg", speed line, focus ring & primary call-to-action.',
    textClass: 'text-white',
    bgClass: 'bg-brand-orange',
  },
  {
    name: 'Orange Light',
    role: 'Highlight',
    token: '--color-brand-orange-light',
    hex: '#F27536',
    usage: 'Hover accents, dark-mode highlights & chart series.',
    textClass: 'text-white',
    bgClass: 'bg-brand-orange-light',
  },
  {
    name: 'Orange Dark',
    role: 'Pressed',
    token: '--color-brand-orange-dark',
    hex: '#C44708',
    usage: 'Active states & high-contrast orange text on light surfaces.',
    textClass: 'text-white',
    bgClass: 'bg-brand-orange-dark',
  },
  {
    name: 'Orange Soft',
    role: 'Tint',
    token: '--color-brand-orange-soft',
    hex: '#FDF0E8',
    usage: 'Warm callout tints & subtle notification backgrounds.',
    textClass: 'text-brand-orange-dark',
    bgClass: 'bg-brand-orange-soft border-b border-border',
  },
]

const SEMANTIC_TOKENS = [
  { name: 'background', varName: '--background', bg: 'bg-background border border-border', fg: 'text-foreground' },
  { name: 'foreground', varName: '--foreground', bg: 'bg-foreground', fg: 'text-background' },
  { name: 'primary', varName: '--primary', bg: 'bg-primary', fg: 'text-primary-foreground' },
  { name: 'secondary', varName: '--secondary', bg: 'bg-secondary border border-border', fg: 'text-secondary-foreground' },
  { name: 'accent', varName: '--accent', bg: 'bg-accent', fg: 'text-accent-foreground' },
  { name: 'muted', varName: '--muted', bg: 'bg-muted border border-border', fg: 'text-muted-foreground' },
  { name: 'destructive', varName: '--destructive', bg: 'bg-destructive', fg: 'text-destructive-foreground' },
  { name: 'card', varName: '--card', bg: 'bg-card border border-border', fg: 'text-card-foreground' },
]

const CHART_TOKENS = [
  { name: '1', label: 'Navy', bg: 'bg-chart-1' },
  { name: '2', label: 'Orange', bg: 'bg-chart-2' },
  { name: '3', label: 'Blue', bg: 'bg-chart-3' },
  { name: '4', label: 'Amber', bg: 'bg-chart-4' },
  { name: '5', label: 'Slate', bg: 'bg-chart-5' },
]

const CONTRAST_PAIRS = [
  {
    label: 'Navy on White',
    ratio: '14.2:1',
    grade: 'AAA',
    boxClass: 'bg-white text-[#04295A] border border-border',
    sample: 'Supply Marg',
  },
  {
    label: 'White on Navy',
    ratio: '14.2:1',
    grade: 'AAA',
    boxClass: 'bg-[#04295A] text-white',
    sample: 'Deliver Ease',
  },
  {
    label: 'White on Orange',
    ratio: '4.9:1',
    grade: 'AA',
    boxClass: 'bg-[#C44708] text-white',
    sample: 'Track Order',
    sampleClass: 'text-xl',
  },
  {
    label: 'Orange Dark on Soft',
    ratio: '5.1:1',
    grade: 'AA',
    boxClass: 'bg-[#FDF0E8] text-[#C44708] border border-border',
    sample: 'Priority Dispatch',
  },
]

const TYPE_SCALE = [
  {
    label: 'Display / Brand',
    spec: 'Plus Jakarta Sans · 800 Italic · -0.03em',
    className:
      'font-display text-3xl sm:text-5xl font-extrabold italic tracking-tight leading-tight',
    sample: (
      <>
        <span className="text-brand-navy dark:text-white">Supply </span>
        <span className="text-brand-orange">Marg</span>
      </>
    ),
  },
  {
    label: 'Heading 1',
    spec: 'Plus Jakarta Sans · 36px · 700 · -0.025em',
    className:
      'font-display text-2xl sm:text-4xl font-bold tracking-tight leading-tight',
    sample: 'Deliver Ease Across Every Route',
  },
  {
    label: 'Heading 2',
    spec: 'Plus Jakarta Sans · 28px · 700 · -0.02em',
    className:
      'font-display text-xl sm:text-3xl font-bold tracking-tight leading-snug',
    sample: 'Fast, Reliable Logistics Management',
  },
  {
    label: 'Heading 3',
    spec: 'Plus Jakarta Sans · 22px · 600 · -0.015em',
    className:
      'font-display text-lg sm:text-2xl font-semibold tracking-tight',
    sample: 'Real-Time Dispatch & Fleet Visibility',
  },
  {
    label: 'Heading 4',
    spec: 'Plus Jakarta Sans · 18px · 600',
    className: 'font-display text-base sm:text-lg font-semibold',
    sample: 'Shipment Summary & Status',
  },
  {
    label: 'Tagline (Logo Style)',
    spec: 'Plus Jakarta Sans · 600 Italic · 0.08em',
    className:
      'font-display text-sm sm:text-base font-semibold italic tracking-widest uppercase',
    sample: '— Deliver Ease —',
  },
  {
    label: 'Body Large',
    spec: 'Inter · 18px · 400 · 1.6',
    className: 'font-sans text-base sm:text-lg leading-relaxed text-foreground',
    sample:
      'Designed directly from the Supply Marg logo palette for high readability, strong contrast, and crisp visual hierarchy across mobile and desktop.',
  },
  {
    label: 'Body Default',
    spec: 'Inter · 16px · 400 · 1.6',
    className: 'font-sans text-sm sm:text-base leading-relaxed text-foreground',
    sample:
      'The quick brown fox jumps over the lazy dog. 0123456789 — ₹ $ % @ # & * () []',
  },
  {
    label: 'Muted / Secondary',
    spec: 'Inter · 14px · 400 · 1.5',
    className: 'font-sans text-xs sm:text-sm leading-normal text-muted-foreground',
    sample:
      'Supporting captions, timestamps, helper text, and table metadata use muted slate tones harmonized with brand navy.',
  },
  {
    label: 'Monospace / Token',
    spec: 'JetBrains Mono · 13px · 500',
    className:
      'font-mono text-xs sm:text-sm font-medium bg-muted px-2.5 py-1.5 rounded-md inline-block max-w-full break-all sm:break-normal',
    sample: '--primary: #04295A; --accent: #C44708;',
  },
]

const FONT_WEIGHTS = [
  { weight: 'font-normal', label: 'Regular', num: '400' },
  { weight: 'font-medium', label: 'Medium', num: '500' },
  { weight: 'font-semibold', label: 'Semibold', num: '600' },
  { weight: 'font-bold', label: 'Bold', num: '700' },
  { weight: 'font-extrabold italic', label: 'ExtraBold Italic', num: '800' },
]

const NAV_SECTIONS = [
  { id: 'brand-colors', label: 'Colors' },
  { id: 'semantic-tokens', label: 'Tokens' },
  { id: 'typography', label: 'Typography' },
  { id: 'components', label: 'Components' },
]

function ColorSwatchCard({ color }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!navigator.clipboard?.writeText) return
    try {
      await navigator.clipboard.writeText(color.hex)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      // Keep the swatch in its uncopied state.
    }
  }

  return (
    <Card className="gap-0 overflow-hidden py-0 transition-shadow hover:shadow-sm">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${color.name} hex ${color.hex}`}
        className={`group flex h-20 w-full cursor-pointer items-end justify-between p-3 text-left transition-opacity active:opacity-85 sm:h-24 ${color.bgClass}`}
      >
        <span className={`font-mono text-xs font-semibold ${color.textClass}`}>
          {color.hex}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold backdrop-blur-xs transition-opacity ${
            copied ? 'opacity-100' : 'opacity-80 sm:opacity-0 sm:group-hover:opacity-100'
          } ${
            color.textClass === 'text-white'
              ? 'bg-black/25 text-white'
              : 'bg-white/80 text-brand-navy'
          }`}
        >
          {copied ? (
            <>
              <Check className="size-3" /> Copied
            </>
          ) : (
            <>
              <Copy className="size-3" /> Copy
            </>
          )}
        </span>
      </button>

      <div className="space-y-1 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-sm font-bold truncate">{color.name}</p>
          <span className="shrink-0 rounded bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-secondary-foreground">
            {color.role}
          </span>
        </div>
        <p className="font-mono text-[11px] text-muted-foreground break-all">
          {color.token}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">{color.usage}</p>
      </div>
    </Card>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground transition-colors">
      {/* Sticky Responsive Header */}
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="shrink-0 rounded-lg border border-border bg-white px-2 py-1 shadow-xs">
              <img
                src="/logo.svg"
                alt="Supply Marg — Deliver Ease"
                className="h-7 w-auto object-contain sm:h-9"
              />
            </div>
            <div className="min-w-0">
              <h1 className="truncate font-display text-sm font-bold leading-none tracking-tight sm:text-lg">
                Supply Marg Theme
              </h1>
              <p className="mt-1 hidden text-xs text-muted-foreground sm:block">
                Colorography &amp; Typography · shadcn/ui
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setDark((d) => !d)}
            className="shrink-0 gap-1.5 px-2.5 sm:gap-2 sm:px-3"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? (
              <Sun className="size-4 text-brand-orange" />
            ) : (
              <Moon className="size-4 text-brand-navy" />
            )}
            <span className="hidden sm:inline">
              {dark ? 'Light Mode' : 'Dark Mode'}
            </span>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:space-y-12 sm:px-6 sm:py-10">
        {/* Intro Strip */}
        <section className="space-y-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <Badge>Navy #04295A</Badge>
                <Badge variant="accent">Orange #E9570D</Badge>
                <Badge variant="secondary">shadcn/ui</Badge>
              </div>
              <h2 className="font-display text-2xl font-extrabold italic tracking-tight sm:text-4xl">
                <span className="text-brand-navy dark:text-white">Colorography </span>
                <span className="text-brand-orange">&amp; Typography</span>
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Colors sampled directly from <code>logo.svg</code> with responsive light and
                dark CSS variables mapped to shadcn/ui components. Tap any swatch to copy its
                hex code.
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-1.5 w-16 rounded-full bg-brand-navy dark:bg-white/90" />
              <span className="h-1.5 w-6 rounded-full bg-brand-orange" />
            </div>
          </div>

          {/* Mobile-friendly quick jump nav */}
          <nav
            aria-label="Section navigation"
            className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="shrink-0 rounded-full border border-border bg-secondary/70 px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {sec.label}
              </a>
            ))}
          </nav>
        </section>

        <Separator />

        {/* 1. Brand Colors from Logo */}
        <section id="brand-colors" className="scroll-mt-20 space-y-4 sm:space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              1. Brand Color Palette
            </h3>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Primary navy (<code>#04295A</code>) and orange (<code>#E9570D</code>) extracted
              from <code>logo.svg</code>, plus harmonious tints and shades.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {BRAND_COLORS.map((color) => (
              <ColorSwatchCard key={color.token} color={color} />
            ))}
          </div>
        </section>

        {/* 2. Semantic shadcn/ui Tokens & Contrast */}
        <section id="semantic-tokens" className="scroll-mt-20 space-y-4 sm:space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              2. Semantic Theme Tokens
            </h3>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Toggle Light / Dark mode in the header to verify live contrast across tokens.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {SEMANTIC_TOKENS.map((item) => (
              <div
                key={item.name}
                className={`flex h-20 flex-col justify-between rounded-lg p-3 sm:h-24 sm:p-4 ${item.bg} ${item.fg}`}
              >
                <span className="font-display text-xs font-bold capitalize sm:text-sm">
                  {item.name}
                </span>
                <span className="truncate font-mono text-[10px] opacity-85 sm:text-[11px]">
                  {item.varName}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Contrast Check */}
            <Card className="gap-4 py-5">
              <CardHeader className="px-4 sm:px-6">
                <CardTitle className="text-base">Brand Contrast Check</CardTitle>
                <CardDescription>Readability of core logo color pairings</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-2.5 px-4 sm:px-6">
                {CONTRAST_PAIRS.map((pair) => (
                  <div
                    key={pair.label}
                    className={`flex flex-col justify-between gap-2 rounded-lg p-3 ${pair.boxClass}`}
                  >
                    <p className={`font-display font-bold leading-tight ${pair.sampleClass ?? 'text-sm'}`}>
                      {pair.sample}
                    </p>
                    <div className="flex items-center justify-between gap-1 text-[10px] font-medium opacity-90">
                      <span className="truncate">{pair.label}</span>
                      <span className="shrink-0 font-mono font-semibold">
                        {pair.grade}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Chart Palette */}
            <Card className="gap-4 py-5">
              <CardHeader className="px-4 sm:px-6">
                <CardTitle className="text-base">Chart Palette</CardTitle>
                <CardDescription>Data series derived from Navy &amp; Orange</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-5 gap-2 px-4 sm:px-6">
                {CHART_TOKENS.map((c) => (
                  <div key={c.name} className="space-y-1.5 text-center">
                    <div className={`h-14 w-full rounded-md sm:h-20 ${c.bg}`} />
                    <p className="font-mono text-[10px] text-muted-foreground sm:text-[11px]">
                      {c.label}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* 3. Typography Scale */}
        <section id="typography" className="scroll-mt-20 space-y-4 sm:space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              3. Typography Scale
            </h3>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Display/Headings: <strong>Plus Jakarta Sans</strong> · Body/UI:{' '}
              <strong>Inter</strong> · Tokens: <strong>JetBrains Mono</strong>
            </p>
          </div>

          <Card className="gap-0 divide-y divide-border overflow-hidden py-0">
            {TYPE_SCALE.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1.5 px-4 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-6 sm:py-5"
              >
                <div className="shrink-0 sm:w-64">
                  <p className="text-xs font-semibold text-foreground sm:text-sm">
                    {row.label}
                  </p>
                  <p className="font-mono text-[10px] text-muted-foreground sm:text-[11px]">
                    {row.spec}
                  </p>
                </div>
                <div className="min-w-0 flex-1">
                  <div className={row.className}>{row.sample}</div>
                </div>
              </div>
            ))}
          </Card>

          {/* Font weights */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
            {FONT_WEIGHTS.map((w) => (
              <Card key={w.label} className="gap-1 px-4 py-3.5 sm:py-4">
                <p className={`font-display text-2xl sm:text-3xl ${w.weight}`}>Aa</p>
                <p className="text-xs font-medium text-foreground">{w.label}</p>
                <p className="font-mono text-[10px] text-muted-foreground">{w.num}</p>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* 4. shadcn/ui Component Check */}
        <section id="components" className="scroll-mt-20 space-y-4 sm:space-y-5">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              4. shadcn/ui Component Check
            </h3>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Interactive preview of theme tokens across core components.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
            <Card className="py-5">
              <CardHeader className="px-4 sm:px-6">
                <CardTitle>Buttons</CardTitle>
                <CardDescription>All theme variants and touch-friendly sizes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-4 sm:px-6">
                <div className="flex flex-wrap gap-2">
                  <Button>Primary</Button>
                  <Button variant="accent">Accent</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="link">Link</Button>
                </div>
                <Separator />
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg" variant="accent" className="w-full sm:w-auto">
                    Large CTA
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="py-5">
              <CardHeader className="px-4 sm:px-6">
                <CardTitle>Badges &amp; Inputs</CardTitle>
                <CardDescription>
                  Status badges and focus ring (<code>#E9570D</code>)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-4 sm:px-6">
                <div className="flex flex-wrap gap-2">
                  <Badge>In Transit</Badge>
                  <Badge variant="accent">Urgent</Badge>
                  <Badge variant="secondary">Scheduled</Badge>
                  <Badge variant="outline">Draft</Badge>
                  <Badge variant="destructive">Delayed</Badge>
                </div>
                <Separator />
                <div className="space-y-2">
                  <label htmlFor="sample-input" className="text-sm font-medium">
                    Sample Input (tap to test focus ring)
                  </label>
                  <Input
                    id="sample-input"
                    placeholder="Enter tracking ID, e.g. SM-2026-001"
                    className="h-10 sm:h-9"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t pt-6 pb-4">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-2">
              <span className="h-1 w-8 rounded-full bg-brand-navy dark:bg-white/90" />
              <span className="h-1 w-3 rounded-full bg-brand-orange" />
              <span className="font-display text-xs font-semibold italic tracking-wider text-muted-foreground uppercase">
                Deliver Ease
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Supply Marg · Colorography &amp; Typography System
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}
