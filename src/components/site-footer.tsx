import { Link } from "react-router-dom"
import { Mail, MapPin, Phone } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="relative border-t border-emerald-500/10 bg-[#020805]/95 px-6 py-12 md:px-12">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-emerald-200">
            <div className="size-2 rounded-full bg-emerald-400" />
            <span className="text-sm font-semibold uppercase tracking-[0.4em]">WhatPay</span>
          </div>
          <p className="max-w-md text-sm text-emerald-100/70">
            Borderless transfers that feel local. Competitive FX, instant MoMo delivery and
            compliance-first infrastructure for African businesses.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-emerald-100/70">
            <div className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="https://wa.me/15551385384" target="_blank" rel="noreferrer">
                +1 555 138 5384
              </a>
            </div>
            <div className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:support@whatpay.com">support@whatpay.com</a>
            </div>
            <div className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Accra • Remote-first</span>
            </div>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3 text-sm text-emerald-100/80">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-200">Navigate</p>
            <nav className="flex flex-col gap-2">
              <Link className="hover:text-emerald-200" to="/about">
                About
              </Link>
              <Link className="hover:text-emerald-200" to="/support">
                FAQs
              </Link>
              <Link className="hover:text-emerald-200" to="/support">
                Support
              </Link>
              <Link className="hover:text-emerald-200" to="/terms">
                Terms
              </Link>
              <Link className="hover:text-emerald-200" to="/privacy">
                Privacy
              </Link>
            </nav>
          </div>
          <div className="space-y-3 text-sm text-emerald-100/80">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-200">Follow</p>
            <div className="flex flex-col gap-2">
              <a className="hover:text-emerald-200" href="#" aria-label="Twitter">
                Twitter
              </a>
              <a className="hover:text-emerald-200" href="#" aria-label="Instagram">
                Instagram
              </a>
              <a className="hover:text-emerald-200" href="#" aria-label="TikTok">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 text-center text-xs text-emerald-100/50">
        © {new Date().getFullYear()} WhatPay Technologies. All rights reserved.
      </div>
    </footer>
  )
}
