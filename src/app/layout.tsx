import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { CommandProvider } from "@/components/providers/command-provider";
import { CommandPalette } from "@/components/command-palette";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "vietnamese"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://tranthanhtung-trevor.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "THANHTUNGG.",
  description: "Trần Thanh Tùng (2005) - TDTU Toán Ứng Dụng. tiệm đêm., OnTapGPLX & MOS Desk.",
  openGraph: {
    title: "THANHTUNGG.",
    description: "Trần Thanh Tùng (2005) - tiệm đêm., OnTapGPLX & MOS Desk.",
    images: ["/images/logo-tg.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "THANHTUNGG.",
    description: "Trần Thanh Tùng (2005) - tiệm đêm., OnTapGPLX & MOS Desk.",
    images: ["/images/logo-tg.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#050507" },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('tt-theme');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}var l=localStorage.getItem('tt-locale');if(l==='en'||l==='vi'){document.documentElement.lang=l;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased selection:bg-zinc-900 selection:text-zinc-50 dark:selection:bg-zinc-100 dark:selection:text-zinc-900">
        <ThemeProvider>
          <LocaleProvider>
            <CommandProvider>
              {children}
              <CommandPalette />
            </CommandProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
