import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { StackProvider, StackTheme } from "@stackframe/stack";
import { stackServerApp } from '@/stack';

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Parlez - AI French Learning Companion',
  description: 'Learn French with AI-powered conversations and instant feedback',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StackProvider app={stackServerApp}>
          <StackTheme>
            {children}
          </StackTheme>
        </StackProvider>
      </body>
    </html>
  )
}

