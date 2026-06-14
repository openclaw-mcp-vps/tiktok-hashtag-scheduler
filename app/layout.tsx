import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TikTok Hashtag Scheduler — Schedule hashtags for optimal TikTok reach',
  description: 'Analyze TikTok hashtag performance trends and schedule posts with optimal hashtag combinations for maximum reach.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ca3366c7-d64b-4c2e-ae9f-fe719d3868a2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
