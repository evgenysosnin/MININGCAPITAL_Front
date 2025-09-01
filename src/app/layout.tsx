import './globals.css'
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { AppLayout } from '@/shared/ui/layout/app'
import { cn } from '@/shared/lib/utils'
import { Toaster } from 'sonner'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'MCLC',
  description: 'Mind your own business',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('min-h-screen bg-background font-sans antialiased', geistSans.variable)}>
        <AppLayout>{children}</AppLayout>
        <Toaster />
      </body>
    </html>
  )
}
