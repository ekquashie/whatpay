import { Link } from "react-router-dom"
import { ArrowRight, Globe2, HeartHandshake, Rocket, ShieldCheck, Users } from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const VALUES = [
  {
    title: "Compliance-first",
    description:
      "Every corridor starts with regulatory approval. We partner with licensed institutions and meet Bank of Ghana, FCA and PCI-DSS requirements from day one.",
    icon: ShieldCheck,
  },
  {
    title: "Built for people",
    description:
      "We obsess about migrant workers, SMEs and families moving value across borders. Simplicity, clarity and trust guide every product decision.",
    icon: HeartHandshake,
  },
  {
    title: "Pan-African ambition",
    description:
      "Remittances are continental. Our infrastructure connects ecosystems in West, East and Southern Africa with transparent FX and instant MoMo payout.",
    icon: Globe2,
  },
]

const MILESTONES = [
  {
    year: "2022",
    title: "Idea to prototype",
    summary:
      "We validated the pain points around cross-border MoMo and built the first corridor between Accra and Lagos with a handful of alpha partners.",
  },
  {
    year: "2023",
    title: "Licensed partnerships",
    summary:
      "We secured settlement partners in Ghana and Nigeria, deployed automated KYC/AML tooling and processed our first million dollars in volume.",
  },
  {
    year: "2024",
    title: "Scaling corridors",
    summary:
      "Expanded to Kenya and South Africa, launched live FX engine and rolled out 24/7 WhatsApp operations support across three time zones.",
  },
]

const LEADERSHIP = [
  {
    name: "Eyram Mensah",
    role: "Co-founder & CEO",
    summary:
      "Former product lead at pan-African payment gateways. Drives the vision for borderless MoMo and strategic partnerships in key markets.",
  },
  {
    name: "Ama Boateng",
    role: "Chief Compliance Officer",
    summary:
      "Ex-Bank of Ghana risk specialist. Leads regulatory relationships, AML frameworks and partner onboarding for every corridor.",
  },
  {
    name: "Kwesi Owusu",
    role: "CTO",
    summary:
      "Built settlement rails at top fintechs across Africa. Oversees engineering, infrastructure and the WhatPay liquidity engine.",
  },
]

export function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(17,94,50,0.35)_0%,_#010705_38%,_#000000_90%)]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-15%] left-[5%] h-[420px] w-[420px] rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[10%] h-[360px] w-[360px] rounded-full bg-sky-500/15 blur-[160px]" />
      </div>

      <header className="relative px-6 pb-16 pt-24 md:px-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <Button
            asChild
            variant="outline"
            className="w-fit border border-emerald-500/40 bg-emerald-500/10 text-emerald-100 hover:bg-emerald-500/20"
          >
            <Link to="/">
              ← Back to home
            </Link>
          </Button>
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-200">About WhatPay</p>
          <h1 className="text-4xl font-semibold text-emerald-50 md:text-5xl">
            We are building the fastest way to move money across African borders.
          </h1>
          <p className="max-w-3xl text-lg text-emerald-100/75">
            WhatPay exists to make mobile money truly borderless. We combine compliance, banking partnerships and
            intuitive product experiences so individuals and businesses can send value instantly without hidden fees.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-emerald-100/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1">
              <Rocket className="h-4 w-4" /> Founded in Accra • 2022
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1">
              <Users className="h-4 w-4" /> Team across Ghana, Nigeria, Kenya
            </span>
          </div>
        </div>
      </header>

      <main className="relative z-10 space-y-20 pb-24">
        <section className="px-6 md:px-12">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {VALUES.map((value) => (
              <Card
                key={value.title}
                className="border-emerald-500/15 bg-gradient-to-br from-[#06140d]/90 via-[#071811]/70 to-[#040d0a]/90"
              >
                <CardHeader className="space-y-4">
                  <div className="inline-flex size-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg text-emerald-50">{value.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-emerald-100/75">{value.description}</CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-6xl rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-[#04110b]/95 via-[#05160f]/80 to-[#03100a]/95 p-10 shadow-[0_0_60px_rgba(34,197,94,0.25)]">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Our mission</p>
                <h2 className="text-3xl font-semibold text-emerald-50 md:text-4xl">
                  Unlock prosperity with instant, transparent cross-border payments.
                </h2>
                <p className="max-w-2xl text-emerald-100/70">
                  Remittances power families, education and trade. We’re creating an infrastructure layer that respects
                  regulatory guardrails while giving users a delightful, near-instant experience.
                </p>
              </div>
              <Button
                asChild
                className="h-12 rounded-full bg-emerald-400 px-6 text-emerald-950 shadow-[0_0_30px_rgba(74,222,128,0.35)] hover:bg-emerald-300"
              >
                <a href="https://wa.me/15551385384" target="_blank" rel="noreferrer">
                  Meet with our team <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-semibold text-emerald-100 md:text-4xl">Milestones</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {MILESTONES.map((item) => (
                <Card
                  key={item.year}
                  className="border-emerald-500/15 bg-gradient-to-br from-[#06140d]/80 via-[#081b12]/70 to-[#040b07]/90"
                >
                  <CardHeader className="space-y-3">
                    <span className="text-sm uppercase tracking-[0.4em] text-emerald-300">{item.year}</span>
                    <CardTitle className="text-xl text-emerald-50">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-emerald-100/70">{item.summary}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-semibold text-emerald-100 md:text-4xl">Leadership</h2>
            <p className="mt-3 max-w-3xl text-emerald-100/70">
              Our distributed team brings deep experience from banking, compliance, mobile money and frontier tech.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {LEADERSHIP.map((leader) => (
                <Card
                  key={leader.name}
                  className="border-emerald-500/15 bg-gradient-to-br from-[#041009]/85 via-[#07170f]/70 to-[#020906]/90"
                >
                  <CardHeader className="space-y-2">
                    <CardTitle className="text-lg text-emerald-50">{leader.name}</CardTitle>
                    <p className="text-sm text-emerald-200/80">{leader.role}</p>
                  </CardHeader>
                  <CardContent className="text-sm text-emerald-100/70">{leader.summary}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-5xl rounded-3xl border border-sky-400/20 bg-gradient-to-br from-[#061322]/80 via-[#041720]/70 to-[#020d13]/90 p-10 shadow-[0_0_50px_rgba(56,189,248,0.2)]">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-sky-200">Join us</p>
                <h2 className="mt-2 text-2xl font-semibold text-emerald-50 md:text-3xl">
                  We’re hiring builders, operators and compliance leaders.
                </h2>
                <p className="mt-3 max-w-xl text-emerald-100/70">
                  Help us grow new corridors, ship resilient payment infrastructure and deliver delightful support to
                  users worldwide.
                </p>
              </div>
              <Button
                className="h-12 rounded-full border border-sky-300/40 bg-transparent px-6 text-sky-100 hover:bg-sky-400/10"
                asChild
              >
                <a href="mailto:careers@whatpay.com">careers@whatpay.com</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
