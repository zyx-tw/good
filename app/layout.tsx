import type { Metadata, Viewport } from "next"

import { cn } from "@/lib/utils"
import { attributeRootLayoutRequest } from "@/lib/otel/layout"
import "@/styles/globals.css"
import { BottomCorners, LegalLinks, TopCorners } from "@/components/corners"
import { NextPageDecode } from "@/components/page-decode-next"
import { TooltipProvider } from "@/components/ui/tooltip"
import { fontVariables } from "@/lib/fonts"

import { MODEL_URL, SITE_DESC, SITE_NAME } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL("https://good.zyx.tw"),
  // The home is the site's name alone; other pages are `<Page> | <Site>`.
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  authors: [{ name: "Loki", url: "https://zyx.tw" }],
  creator: "Loki",
  keywords: ["乖乖", "digital amulet", "電子護符", "zyx"],
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESC,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESC,
  },
}

// Safari tints its bars from theme-color: the page's background.
export const viewport: Viewport = { themeColor: "#fdfdfc" }

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Client attribution for Sensorium — see @workspace/otel/layout for why
  // this has to run here (Node.js Server Component) and not middleware.
  await attributeRootLayoutRequest()

  return (
    <html lang="en" className={cn("antialiased", fontVariables, "font-sans")}>
      <head>
        <link
          rel="preload"
          href={MODEL_URL}
          as="fetch"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <NextPageDecode />
        <TooltipProvider>
          <TopCorners trail={[{ label: "GOOD" }]} />
          {children}
          <BottomCorners links={<LegalLinks />} />
        </TooltipProvider>
      </body>
    </html>
  )
}
