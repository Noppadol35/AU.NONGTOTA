import type { Metadata, Viewport } from "next";
import { Inter, Onest, IBM_Plex_Sans_Thai, Kanit } from "next/font/google";
import "./globals.css";
import { getLocale } from "@/lib/get-locale";
import { LocaleProvider } from "@/components/locale-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
});
const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
});
// Brand wordmark only (AU.NONGTOTA / อู่ น้อง.โตต้า): one heavy face for both scripts.
const kanit = Kanit({
  subsets: ["thai", "latin"],
  weight: ["800"],
  variable: "--font-kanit",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f8" },
    { media: "(prefers-color-scheme: dark)", color: "#040609" },
  ],
};

const SITE_COPY = {
  th: {
    title: "อู่ น้อง.โตต้า - AU.NONGTOTA",
    description:
      "บริการซ่อมรถโตโยต้าอย่างมืออาชีพ ราคายุติธรรม รับประกันคุณภาพ ช่างผู้เชี่ยวชาญ อะไหล่แท้ และราคาโปร่งใส ในประเทศไทย",
    ogDescription:
      "บริการซ่อมรถโตโยต้าอย่างมืออาชีพ ราคายุติธรรม รับประกันคุณภาพ",
    ogLocale: "th_TH",
  },
  en: {
    title: "อู่ น้อง.โตต้า - AU.NONGTOTA",
    description:
      "Professional Toyota repair services with fair prices and guaranteed quality. Expert technicians, genuine parts, and transparent pricing in Thailand.",
    ogDescription:
      "Professional Toyota repair services with fair prices and guaranteed quality.",
    ogLocale: "en_US",
  },
} as const;

export function generateMetadata(): Metadata {
  const c = SITE_COPY[getLocale()];
  return {
    title: c.title,
    description: c.description,
    keywords:
      "Toyota repair, car service, automotive repair, engine repair, body paint, maintenance, electrical repair, Thailand, อู่ น้องโตต้า, อู่ น้อง.โตต้า, อู่น้องโตต้า, อู่น้อง.โตต้า",
    authors: [{ name: "AU.NONGTOTA" }],
    robots: "index, follow",
    verification: {
      google: "QcYGGJMJGToiai5t3n5h_7tyKXtKDocPTMLjkyEMYCk",
    },
    openGraph: {
      title: c.title,
      description: c.ogDescription,
      type: "website",
      locale: c.ogLocale,
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = getLocale();
  return (
    <html
      lang={locale}
      className={`${inter.variable} ${onest.variable} ${plexThai.variable} ${kanit.variable}`}
    >
      <head>
        <link rel="icon" href="/maintenance.png" type="image/png" />
        <link rel="apple-touch-icon" href="/maintenance.png" />
      </head>
      <body className="font-sans bg-background text-foreground antialiased">
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
