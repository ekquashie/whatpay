import type { LucideIcon } from "lucide-react"
import {
  ArrowRight,
  BadgeCheck,
  Globe2,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react"

import { GlobeScene } from "@/components/Globe"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type InfoItem = {
  title: string
  description: string
  icon: LucideIcon
}

const HOW_IT_WORKS_STEPS: InfoItem[] = [
  {
    title: "Sign up and verify your identity",
    description: "Complete a quick, compliant onboarding flow in minutes.",
    icon: BadgeCheck,
  },
  {
    title: "Add your MoMo account",
    description: "Connect MTN, Vodafone, AirtelTigo or your preferred wallet.",
    icon: Wallet,
  },
  {
    title: "Add your 6 digit security PIN",
    description: "Lock every transfer behind a private passcode only you know.",
    icon: Lock,
  },
  {
    title: "Enter amount and recipient",
    description: "Search contacts or enter recipient details manually.",
    icon: Zap,
  },
  {
    title: "Confirm and send instantly",
    description: "Review the live rate, tap send and track delivery in real time.",
    icon: ArrowRight,
  },
]

const SECURITY_POINTS: InfoItem[] = [
  {
    title: "Fully KYC & AML Compliant",
    description: "Automated checks keep every transfer aligned with global regulation.",
    icon: ShieldCheck,
  },
  {
    title: "Encrypted Transactions",
    description: "End-to-end encryption and tokenized credentials protect your wallets.",
    icon: Lock,
  },
  {
    title: "Regulated Partners",
    description: "Bank of Ghana licensed partners and PCI-DSS compliant processors.",
    icon: BadgeCheck,
  },
]

const FEATURE_POINTS: InfoItem[] = [
  {
    title: "Low fees & transparent rates",
    description: "Always know the exact amount your recipient receives with zero surprises.",
    icon: Sparkles,
  },
  {
    title: "Real-time exchange rates",
    description: "Live FX engine sources the best corridor rate before you confirm.",
    icon: Globe2,
  },
  {
    title: "Instant MoMo integration",
    description: "Initiate payouts straight into mobile money wallets, no extra hops.",
    icon: Wallet,
  },
  {
    title: "24/7 customer support",
    description: "WhatsApp-first support team ready day and night across time zones.",
    icon: MessageCircle,
  },
  {
    title: "Multi-currency wallet",
    description: "Fund and hold balances in GHS, NGN, KES and more from one dashboard.",
    icon: Mail,
  },
]

type CorridorTone = "emerald" | "sky" | "yellow" | "rose" | "violet"

const CORRIDORS: Array<{ label: string; status: string; tone: CorridorTone }> =
  [
    {
      label: "Ghana ↔ Nigeria",
      status: "Active",
      tone: "emerald",
    },
    {
      label: "Ghana ↔ Kenya",
      status: "Active",
      tone: "sky",
    },
    {
      label: "Ghana ↔ South Africa",
      status: "Active",
      tone: "yellow",
    },
    {
      label: "Ghana ↔ UK",
      status: "Coming soon",
      tone: "rose",
    },
    {
      label: "Ghana ↔ USA",
      status: "Coming soon",
      tone: "violet",
    },
  ];

const CORRIDOR_TONES: Record<CorridorTone, { container: string; badge: string }> = {
  emerald: {
    container: "bg-emerald-500/15 text-emerald-200",
    badge: "bg-emerald-500 text-emerald-950",
  },
  sky: { container: "bg-sky-500/15 text-sky-200", badge: "bg-sky-400 text-sky-950" },
  yellow: {
    container: "bg-yellow-400/20 text-yellow-200",
    badge: "bg-yellow-400 text-yellow-900",
  },
  rose: { container: "bg-rose-500/15 text-rose-200", badge: "bg-rose-400 text-rose-950" },
  violet: {
    container: "bg-violet-500/15 text-violet-200",
    badge: "bg-violet-400 text-violet-950",
  },
}

function CorridorBadge({ label, status, tone }: { label: string; status: string; tone: CorridorTone }) {
  const { container, badge } = CORRIDOR_TONES[tone]

  return (
    <div className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${container}`}>
      <span className="font-medium">{label}</span>
      <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${badge}`}>
        {status}
      </span>
    </div>
  )
}

export function HomePage() {
  return (
    <div className="relative overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(17,94,50,0.35)_0%,_#010705_38%,_#000000_90%)]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-20%] left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[10%] h-[420px] w-[420px] rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute bottom-[-15%] right-[5%] h-[480px] w-[480px] rounded-full bg-rose-500/10 blur-[180px]" />
      </div>

      <header className="relative px-6 pb-20 pt-28 md:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-5 py-2 text-sm font-semibold text-emerald-200 shadow-[0_0_50px_rgba(16,185,129,0.25)]">
            <span className="size-2 rounded-full bg-emerald-400" />
            WhatPay • Borderless MoMo transfers
          </div>
          <h1 className="mt-8 text-4xl font-semibold leading-tight text-emerald-50 drop-shadow-lg md:text-6xl">
            Send Money Instantly. Anywhere. Anytime.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-emerald-100/80 md:text-xl">
            WhatPay lets you transfer money across borders securely and at the best rates. Instant mobile money settlements, transparent fees and a trusted compliance stack built for Africa.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-emerald-400 text-emerald-950 shadow-[0_0_35px_rgba(74,222,128,0.45)] transition hover:bg-emerald-300"
            >
              <a href="https://wa.me/15551385384" target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" /> Get Started
              </a>
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="lg"
                  className="border border-emerald-300/60 bg-transparent text-emerald-100 hover:bg-emerald-400/10"
                >
                  <Sparkles className="mr-2 h-5 w-5" /> Live rates guarantee
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64 border-emerald-400/20 bg-[#05120c] text-emerald-50">
                <p className="text-sm text-emerald-100/80">
                  Every transfer locks the live FX rate for 15 minutes. If the market slips, we pay the difference so your recipient never loses value.
                </p>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </header>

      <main className="relative z-10 space-y-24 pb-28">
        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center gap-3 text-emerald-200">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
              <span className="text-xs uppercase tracking-[0.5em]">How it works</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold text-emerald-100 md:text-4xl">
              Move money across Africa in five guided steps.
            </h2>
            <p className="mt-3 max-w-3xl text-emerald-100/70">
              Every interaction is tuned for speed, compliance and peace of mind. From onboarding to instant settlement, your recipients stay one tap away.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <Card
                  key={step.title}
                  className="relative overflow-hidden border-emerald-500/15 bg-gradient-to-br from-[#07130c]/90 via-[#05170d]/70 to-[#030907]/90 backdrop-blur"
                >
                  <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
                  <CardHeader className="relative">
                    <div className="inline-flex size-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                      <step.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="mt-4 text-lg text-emerald-50">{step.title}</CardTitle>
                    <CardDescription className="text-emerald-100/70">{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-emerald-200">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
                <span className="text-xs uppercase tracking-[0.5em]">Supported corridors</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
              </div>
              <h2 className="text-3xl font-semibold text-emerald-100 md:text-4xl">
                Build routes that mirror real remittance flows.
              </h2>
              <p className="max-w-2xl text-emerald-100/70">
                WhatPay connects major money corridors out of Ghana with lightning-fast settlement and transparent pricing. More markets launch every quarter.
              </p>
              <div className="flex flex-col gap-3">
                {CORRIDORS.map((corridor) => (
                  <CorridorBadge key={corridor.label} {...corridor} />
                ))}
              </div>
            </div>
            <div className="grid gap-6">
              <GlobeScene />
              <Card className="border-sky-500/20 bg-[#07121f]/80 p-6 text-sky-100">
                <CardTitle className="text-base font-medium text-sky-100">Live route visualisation</CardTitle>
                <CardDescription className="mt-1 text-sky-100/70">
                  The globe rotates through active payment corridors so you can track payouts in motion. Coming soon: corridor-level liquidity stats.
                </CardDescription>
              </Card>
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center gap-3 text-emerald-200">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-rose-400/60 to-transparent" />
              <span className="text-xs uppercase tracking-[0.5em]">Security & Trust</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-rose-400/60 to-transparent" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold text-emerald-100 md:text-4xl">
              Compliance-grade protection in every transaction.
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SECURITY_POINTS.map((item) => (
                <Card
                  key={item.title}
                  className="border-emerald-500/15 bg-gradient-to-br from-[#120909]/80 via-[#0a1410]/70 to-[#040a07]/90"
                >
                  <CardHeader>
                    <div className="inline-flex size-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="mt-4 text-lg text-emerald-50">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-emerald-100/70">{item.description}</CardContent>
                  <CardFooter className="pt-0 text-xs uppercase tracking-widest text-emerald-200/60">
                    PCI DSS • Bank of Ghana licensed partners
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center gap-3 text-emerald-200">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent" />
              <span className="text-xs uppercase tracking-[0.5em]">Features</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold text-emerald-100 md:text-4xl">
              Everything you need to power borderless payouts.
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FEATURE_POINTS.map((feature) => (
                <Card
                  key={feature.title}
                  className="border-yellow-400/25 bg-gradient-to-br from-[#120d04]/70 via-[#0b1709]/60 to-[#050a06]/90"
                >
                  <CardHeader>
                    <div className="inline-flex size-12 items-center justify-center rounded-full bg-yellow-400/20 text-yellow-200">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="mt-4 text-lg text-emerald-50">{feature.title}</CardTitle>
                    <CardDescription className="text-emerald-100/70">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-[#06130c]/95 via-[#05160f]/80 to-[#04110c]/95 p-10 shadow-[0_0_60px_rgba(34,197,94,0.26)]">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div>
                <span className="text-xs uppercase tracking-[0.5em] text-emerald-300">Get Started</span>
                <h3 className="mt-4 text-3xl font-semibold text-emerald-50 md:text-4xl">Start using WhatPay today</h3>
                <p className="mt-4 text-emerald-100/70">
                  Scan the WhatsApp QR code to launch onboarding with our support team or drop your email below to receive an invite with demo access.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Input
                    type="email"
                    placeholder="Your business email"
                    className="border-emerald-400/30 bg-[#04100b]/80 text-emerald-50 placeholder:text-emerald-200/50"
                  />
                  <Button className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300">Join the waitlist</Button>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-emerald-200/80">
                  <div className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <a
                      href="https://wa.me/15551385384"
                      className="hover:text-emerald-200"
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp: +1 555 138 5384
                    </a>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <a href="mailto:support@whatpay.com" className="hover:text-emerald-200">
                      support@whatpay.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative mx-auto flex h-56 w-56 items-center justify-center rounded-2xl border border-dashed border-emerald-300/40 bg-emerald-500/10 p-6">
                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-emerald-500/30 to-transparent blur-2xl" />
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl bg-[#020906]/70 text-center text-emerald-100">
                  <div className="text-xs uppercase tracking-[0.4em] text-emerald-200/80">Scan</div>
                  <div className="h-28 w-28 rounded bg-[radial-gradient(circle,_rgba(255,255,255,0.6)_0%,_rgba(15,23,42,0.15)_75%,_rgba(2,10,7,0.8)_100%)] shadow-[0_0_25px_rgba(74,222,128,0.35)]" />
                  <div className="flex items-center gap-2 text-xs text-emerald-200/70">
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp onboarding</span>
                  </div>
                </div>
                <a
                  className="absolute inset-0"
                  href="https://wa.me/15551385384"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Start a WhatsApp chat"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
