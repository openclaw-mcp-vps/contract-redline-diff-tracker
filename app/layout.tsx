import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RedlineDiff — Track Contract Changes Across Negotiation Rounds',
  description: 'Visual diff tool for legal contracts. See exactly what changed between versions with clause-level change tracking. Built for law firms and in-house legal teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9e806611-e343-4b86-99eb-8ae53a839dbb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
