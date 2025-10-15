import { Link } from "react-router-dom"
import { FileCheck2, Scale, ShieldCheck, Wallet } from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const TERMS_SECTIONS = [
  {
    heading: "1. Acceptance of terms",
    body: [
      "By creating a WhatPay account, accessing our digital products or using our payment services you agree to these Terms and Conditions.",
      "If you represent a business, you confirm you have authority to bind the entity to these terms.",
    ],
    icon: FileCheck2,
  },
  {
    heading: "2. Services & eligibility",
    body: [
      "WhatPay enables cross-border money transfers, currency exchange and mobile money payouts in supported corridors.",
      "You must be at least 18 years old, successfully complete KYC verification and comply with corridor-specific limits and documentation.",
    ],
    icon: ShieldCheck,
  },
  {
    heading: "3. Fees & exchange rates",
    body: [
      "We display applicable fees and FX rates before you confirm any transaction. By proceeding you accept the displayed price.",
      "Fees may vary by corridor, payment method and regulatory requirements. We may waive fees during promotional periods.",
    ],
    icon: Wallet,
  },
  {
    heading: "4. Compliance obligations",
    body: [
      "You agree not to use WhatPay for unlawful purposes. We conduct AML/CFT checks and may request additional information or decline transactions.",
      "We report suspicious activity to regulators and cooperate with law enforcement as required by law.",
    ],
    icon: Scale,
  },
]

const LIABILITY_ITEMS = [
  "WhatPay is not liable for delays caused by downstream financial institutions, telecom operators or inaccurate recipient information.",
  "We limit liability to the amount of the affected transaction unless prohibited by law.",
  "You must notify us within 30 days of any unauthorised or erroneous transaction for investigation.",
]

export function TermsPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(15,118,110,0.4)_0%,_#010705_38%,_#000000_90%)]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-12%] left-[15%] h-[420px] w-[420px] rounded-full bg-emerald-500/20 blur-[150px]" />
        <div className="absolute bottom-[-15%] right-[8%] h-[380px] w-[380px] rounded-full bg-rose-500/15 blur-[150px]" />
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
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-200">Terms & Conditions</p>
          <h1 className="text-4xl font-semibold text-emerald-50 md:text-5xl">
            Understand the rules that keep our corridors safe and compliant.
          </h1>
          <p className="text-lg text-emerald-100/75">
            These terms govern how you use WhatPay’s services. Please review them carefully before initiating transfers
            or onboarding your business.
          </p>
          <div className="text-sm text-emerald-100/60">Last updated: March 22, 2025</div>
        </div>
      </header>

      <main className="relative z-10 space-y-16 pb-24">
        <section className="px-6 md:px-12">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            {TERMS_SECTIONS.map((section) => (
              <Card
                key={section.heading}
                className="border-emerald-500/15 bg-gradient-to-br from-[#061311]/90 via-[#071710]/70 to-[#020b08]/90"
              >
                <CardHeader className="space-y-4">
                  <div className="inline-flex size-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                    <section.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg text-emerald-50">{section.heading}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-emerald-100/75">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-5xl rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-[#04130d]/95 via-[#04160f]/80 to-[#03100b]/95 p-10 shadow-[0_0_50px_rgba(34,197,94,0.25)]">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Liability & disputes</p>
            <h2 className="mt-3 text-3xl font-semibold text-emerald-50 md:text-4xl">Our responsibilities & yours.</h2>
            <div className="mt-6 space-y-2 text-sm text-emerald-100/75">
              {LIABILITY_ITEMS.map((item) => (
                <div key={item} className="flex gap-3">
                  <span className="mt-1 size-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-emerald-100/70">
              Disputes may be resolved through our support desk, and where unresolved shall be governed by the laws of
              the Republic of Ghana.
            </p>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            <Card className="border-emerald-500/15 bg-gradient-to-br from-[#04130e]/85 via-[#071a11]/70 to-[#030c08]/90">
              <CardHeader>
                <CardTitle className="text-lg text-emerald-50">Transaction holds & cancellations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-emerald-100/75">
                <p>
                  We may place a hold or cancel transactions to investigate compliance alerts, suspected fraud or
                  technical errors. You’ll receive a notification outlining next steps.
                </p>
                <p>
                  Funds will be released or refunded as soon as investigations are complete.
                </p>
              </CardContent>
            </Card>
            <Card className="border-emerald-500/15 bg-gradient-to-br from-[#051322]/80 via-[#061b22]/70 to-[#020d13]/90">
              <CardHeader>
                <CardTitle className="text-lg text-emerald-50">Changes to these terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-emerald-100/75">
                <p>
                  We may update these terms for regulatory, operational or product reasons. When material changes occur
                  we’ll notify you via email or in-app alert at least 14 days in advance.
                </p>
                <p>
                  Continued use of WhatPay after the effective date constitutes acceptance of the updated terms.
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
