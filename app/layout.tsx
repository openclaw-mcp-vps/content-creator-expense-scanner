import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CreatorExpense — Scan Receipts, Maximize Tax Deductions',
  description: 'OCR receipt scanner that automatically categorizes business expenses for content creators with tax-optimized categories. Built for YouTubers, streamers, and influencers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="26c4eec4-d1ff-4376-ae0f-4b66ac79c9cc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
