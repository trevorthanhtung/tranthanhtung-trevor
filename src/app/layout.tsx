import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { CommandProvider } from "@/components/providers/command-provider";
import { CommandPalette } from "@/components/command-palette";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-bricolage",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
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
  description:
    "Hồ sơ cá nhân của Trần Thanh Tùng - Toán Ứng Dụng TDTU, dự án cá nhân và liên hệ.",
  openGraph: {
    title: "THANHTUNGG.",
    description:
      "Hồ sơ cá nhân của Trần Thanh Tùng - Toán Ứng Dụng TDTU, dự án cá nhân và liên hệ.",
    images: ["/images/logo-tg.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "THANHTUNGG.",
    description:
      "Hồ sơ cá nhân của Trần Thanh Tùng - Toán Ứng Dụng TDTU, dự án cá nhân và liên hệ.",
    images: ["/images/logo-tg.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#07090e" },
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
      className={`${bricolage.variable} ${beVietnamPro.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased selection:bg-[var(--text-primary)] selection:text-[var(--bg-canvas)]">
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
