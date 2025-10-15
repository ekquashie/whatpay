import { Link } from "react-router-dom"
import { Lock, ShieldCheck, UserCheck, Users } from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const PRIVACY_SECTIONS = [
  {
    icon: ShieldCheck,
    title: "1. Data controllers & scope",
    content: [
      "WhatPay Technologies Ltd. (" +
        "“WhatPay”, “we”, “our”, “us”) provides cross-border payment services and acts as the data controller for the personal information we collect.",
      "This privacy policy covers users of our mobile/web products, business partners, corridor recipients and website visitors.",
    ],
  },
  {
    icon: Users,
    title: "2. Information we collect",
    content: [
      "Identity data: full name, date of birth, nationality, government-issued IDs and facial biometrics for KYC.",
      "Contact data: phone numbers, email addresses, postal addresses for communication and compliance reporting.",
      "Transaction data: transfer amounts, counterparties, corridor details, device identifiers and session metadata.",
    ],
  },
  {
    icon: UserCheck,
    title: "3. How we use your data",
    content: [
      "Provide and improve our payment services, including onboarding, transaction processing and customer support.",
      "Meet legal and regulatory requirements such as AML/CFT monitoring, reporting and sanctions screening.",
      "Prevent fraud, secure our systems and conduct internal analytics for corridor performance.",
    ],
  },
  {
    icon: Lock,
    title: "4. Sharing & international transfers",
    content: [
      "We share data with licensed banking partners, compliance vendors, payment processors and support providers strictly under contractual safeguards.",
      "Cross-border transfers comply with applicable data protection laws; we rely on adequacy decisions, standard contractual clauses or user consent where required.",
    ],
  },
]

const YOUR_RIGHTS = [
  "Access, correct or delete the personal data we hold about you.",
  "Object to or restrict certain processing activities, subject to legal obligations.",
  "Withdraw consent for optional uses, such as marketing updates.",
  "Submit complaints to your local data protection authority or contact privacy@whatpay.com for any request.",
]

export function PrivacyPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(29,78,42,0.45)_0%,_#010705_36%,_#000000_90%)]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-12%] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/25 blur-[160px]" />
        <div className="absolute bottom-[-15%] right-[5%] h-[360px] w-[360px] rounded-full bg-yellow-400/15 blur-[140px]" />
      </div>

      <header className="relative px-6 pb-16 pt-24 md:px-12">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <Button
            asChild
            variant="outline"
            className="w-fit border border-emerald-500/40 bg-emerald-500/10 text-emerald-100 hover:bg-emerald-500/20"
          >
            <Link to="/">← Back to home</Link>
          </Button>
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-200">Privacy Policy</p>
          <h1 className="text-4xl font-semibold text-emerald-50 md:text-5xl">
            Your data is protected by design and by default.
          </h1>
          <p className="text-lg text-emerald-100/75">
            We collect only the information required to deliver secure, compliant transfers. This policy explains how we
            handle and protect your personal data across every corridor.
          </p>
          <div className="text-sm text-emerald-100/60">
            Last updated: March 22, 2025
          </div>
        </div>
      </header>

      <main className="relative z-10 space-y-16 pb-24">
        <section className="px-6 md:px-12">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            {PRIVACY_SECTIONS.map((section) => (
              <Card
                key={section.title}
                className="border-emerald-500/15 bg-gradient-to-br from-[#06150f]/90 via-[#071811]/70 to-[#030c08]/90"
              >
                <CardHeader className="space-y-4">
                  <div className="inline-flex size-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                    <section.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg text-emerald-50">{section.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-emerald-100/75">
                  {section.content.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-5xl rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-[#04130c]/95 via-[#05170f]/80 to-[#04100c]/95 p-10 shadow-[0_0_55px_rgba(34,197,94,0.25)]">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Your rights</p>
            <h2 className="mt-3 text-3xl font-semibold text-emerald-50 md:text-4xl">
              Control your information at every step.
            </h2>
            <div className="mt-6 space-y-2 text-sm text-emerald-100/75">
              {YOUR_RIGHTS.map((item) => (
                <div key={item} className="flex gap-3">
                  <span className="mt-1 size-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 inline-flex flex-wrap items-center gap-3 text-sm text-emerald-100/80">
              <span>Request support:</span>
              <a className="rounded-full border border-emerald-400/40 px-3 py-1 hover:bg-emerald-400/10" href="mailto:privacy@whatpay.com">
                privacy@whatpay.com
              </a>
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            <Card className="border-emerald-500/15 bg-gradient-to-br from-[#06130e]/85 via-[#081910]/70 to-[#040c08]/90">
              <CardHeader>
                <CardTitle className="text-lg text-emerald-50">Data retention</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-emerald-100/75">
                <p>
                  We retain identity and transaction data for at least seven (7) years in line with anti-money laundering
                  regulations. When retention periods expire we securely delete or anonymise the data.
                </p>
                <p>
                  Backup systems follow the same retention windows and are encrypted with strict access controls.
                </p>
              </CardContent>
            </Card>
            <Card className="border-emerald-500/15 bg-gradient-to-br from-[#051325]/80 via-[#041a22]/70 to-[#020d13]/90">
              <CardHeader>
                <CardTitle className="text-lg text-emerald-50">Security controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-emerald-100/75">
                <p>
                  We use multi-factor authentication, hardware-backed key management, encrypted storage and continuous
                  monitoring to protect your information.
                </p>
                <p>
                  Independent auditors review our controls annually under PCI-DSS and SOC 2 aligned frameworks.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
