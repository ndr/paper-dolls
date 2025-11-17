import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Paper Dolls Wardrobe',
  description: 'Online wardrobe application with paper doll dressing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
