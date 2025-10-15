import { Link } from "react-router-dom"
import {
  AlarmClock,
  Headphones,
  LifeBuoy,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const SUPPORT_CHANNELS = [
  {
    title: "WhatsApp concierge",
    description:
      "Instant access to our operations team for transaction status, onboarding help or corridor questions.",
    icon: MessageCircle,
    action: {
      label: "Chat on WhatsApp",
      href: "https://wa.me/15551385384",
    },
  },
  {
    title: "Email support",
    description:
      "Detailed queries about settlements, compliance reviews or bulk payouts get a same-day response.",
    icon: Mail,
    action: {
      label: "support@whatpay.com",
      href: "mailto:support@whatpay.com",
    },
  },
  {
    title: "Emergency line",
    description:
      "24/7 hotline for urgent incident escalation, payment holds or security notifications.",
    icon: Phone,
    action: {
      label: "+1 555 138 5384",
      href: "tel:+15551385384",
    },
  },
]

const FAQS = [
  {
    question: "How long do international transfers take?",
    answer:
      "In most supported corridors payouts settle in mobile money wallets within minutes. Bank payouts can take up to 4 business hours depending on the receiving institution.",
  },
  {
    question: "What KYC information do I need?",
    answer:
      "Individual users submit a government-issued ID plus a selfie for facial match. Businesses provide corporate registration, beneficial ownership details and authorised signatory IDs.",
  },
  {
    question: "Are there transfer limits?",
    answer:
      "Yes. Limits vary by corridor and partner bank. Verified users can send up to $5,000 daily equivalents. Higher limits require additional due diligence and compliance approvals.",
  },
  {
    question: "How does WhatPay handle compliance?",
    answer:
      "We run automated screening against global watchlists, perform ongoing transaction monitoring and collaborate with Bank of Ghana licensed partners for reporting.",
  },
]

export function SupportPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(20,83,45,0.4)_0%,_#010705_38%,_#000000_90%)]">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[35%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[140px]" />
        <div className="absolute bottom-[-15%] right-[15%] h-[420px] w-[420px] rounded-full bg-sky-500/15 blur-[160px]" />
      </div>

      <header className="relative px-6 pb-16 pt-24 md:px-12">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 text-center">
          <Button
            asChild
            variant="outline"
            className="mx-auto w-fit border border-emerald-500/40 bg-emerald-500/10 text-emerald-100 hover:bg-emerald-500/20"
          >
            <Link to="/">← Back to home</Link>
          </Button>
          <p className="text-xs uppercase tracking-[0.5em] text-emerald-200">Support Centre</p>
          <h1 className="text-4xl font-semibold text-emerald-50 md:text-5xl">
            We’re here 24/7 to keep your transfers moving.
          </h1>
          <p className="text-lg text-emerald-100/75">
            Reach our team on WhatsApp, phone or email. Find answers to common questions and escalate incidents in
            minutes.
          </p>
          <div className="mx-auto flex flex-wrap items-center justify-center gap-3 text-sm text-emerald-100/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1">
              <LifeBuoy className="h-4 w-4" /> Dedicated corridor specialists
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1">
              <AlarmClock className="h-4 w-4" /> 15 minute first response
            </span>
          </div>
        </div>
      </header>

      <main className="relative z-10 space-y-16 pb-24">
        <section className="px-6 md:px-12">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {SUPPORT_CHANNELS.map((channel) => (
              <Card
                key={channel.title}
                className="border-emerald-500/15 bg-gradient-to-br from-[#06150f]/85 via-[#081a14]/70 to-[#040d0a]/90"
              >
                <CardHeader className="space-y-4">
                  <div className="inline-flex size-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                    <channel.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg text-emerald-50">{channel.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-emerald-100/75">
                  <p>{channel.description}</p>
                  <Button
                    asChild
                    className="w-full border border-emerald-400/40 bg-transparent text-emerald-100 hover:bg-emerald-400/15"
                  >
                    <a href={channel.action.href} target="_blank" rel="noreferrer">
                      {channel.action.label}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-12" id="faqs">
          <div className="mx-auto max-w-5xl rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-[#04120b]/95 via-[#05160f]/80 to-[#04110c]/95 p-10 shadow-[0_0_55px_rgba(34,197,94,0.25)]">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">FAQs</p>
                <h2 className="mt-2 text-3xl font-semibold text-emerald-50 md:text-4xl">
                  Answers to common questions.
                </h2>
              </div>
              <Button
                asChild
                className="h-11 rounded-full bg-emerald-400 px-6 text-emerald-950 hover:bg-emerald-300"
              >
                <a href="mailto:support@whatpay.com">Email us directly</a>
              </Button>
            </div>
            <div className="mt-8 space-y-4">
              {FAQS.map((faq) => (
                <Card key={faq.question} className="border-emerald-400/15 bg-[#04100b]/75">
                  <CardHeader>
                    <CardTitle className="text-base text-emerald-50">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-emerald-100/75">{faq.answer}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-4xl rounded-3xl border border-sky-400/20 bg-gradient-to-br from-[#061424]/80 via-[#04171f]/70 to-[#020d13]/90 p-10 shadow-[0_0_50px_rgba(56,189,248,0.2)]">
            <div className="space-y-4 text-center">
              <p className="text-xs uppercase tracking-[0.4em] text-sky-200">Status alerts</p>
              <h2 className="text-3xl font-semibold text-emerald-50">Subscribe to incident updates.</h2>
              <p className="mx-auto max-w-2xl text-emerald-100/70">
                Receive proactive notifications about corridor maintenance, partner downtime or FX market volatility.
              </p>
              <form className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row">
                <Input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="border-sky-400/30 bg-[#04121d]/80 text-emerald-50 placeholder:text-emerald-200/50"
                />
                <Button className="bg-sky-400 text-sky-950 hover:bg-sky-300">Subscribe</Button>
              </form>
              <p className="text-xs text-emerald-200/70">
                We respect your inbox. Only critical service communications—no marketing noise.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 md:px-12">
          <div className="mx-auto max-w-5xl rounded-3xl border border-emerald-400/20 bg-gradient-to-r from-[#040d09]/95 via-[#05140f]/80 to-[#040e0b]/95 p-10">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.4em] text-emerald-300">Trust & Safety</p>
                <h2 className="text-2xl font-semibold text-emerald-50 md:text-3xl">Escalate a security concern.</h2>
                <p className="text-emerald-100/70">
                  Report suspicious activity or potential fraud directly to our security desk for immediate action.
                </p>
              </div>
              <div className="flex flex-col gap-3 text-sm text-emerald-100/80">
                <div className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-300" /> security@whatpay.com
                </div>
                <div className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-emerald-300" /> +1 555 138 5384 (option 2)
                </div>
                <div className="inline-flex items-center gap-2">
                  <Headphones className="h-4 w-4 text-emerald-300" /> Dedicated response team within 30 minutes
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
