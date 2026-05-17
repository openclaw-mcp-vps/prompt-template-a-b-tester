import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptAB — A/B Test AI Prompts with Cost Tracking',
  description: 'Split test prompt variations, track performance metrics and token costs to optimize AI spending.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4f821e48-1b80-4db3-a544-1ee03748d4be"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
