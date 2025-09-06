import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "StudentHome - Поиск жилья для студентов",
  description: "Современная платформа для поиска студенческого жилья с удобными фильтрами и картой",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>

{/* Video background */}
<video
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  className="fixed top-0 left-0 w-full h-full object-cover -z-10 bg-transparent"
>
  <source src="19.mp4" type="video/mp4" />
</video>

        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
