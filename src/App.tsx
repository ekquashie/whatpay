import { Route, Routes } from "react-router-dom"

import { AboutPage } from "@/pages/About"
import { HomePage } from "@/pages/Home"
import { PrivacyPage } from "@/pages/Privacy"
import { SupportPage } from "@/pages/Support"
import { TermsPage } from "@/pages/Terms"

function NotFoundPage() {
  return <HomePage />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
