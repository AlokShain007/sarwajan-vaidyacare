import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { COMPANY_INFO } from "@/lib/company";
import { assetPath } from "@/lib/assets";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  title: {
    default: `${COMPANY_INFO.shortBrand} — Immediate Home Nursing, Bedside Care & Vaidya 24 | Patna`,
    template: `%s | ${COMPANY_INFO.shortBrand}`,
  },
  description:
    "Immediate home nursing and quick bedside support operated by SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED in Patna, Bihar. Injections, IV drips, wound dressing, catheter care, nebulisation, vaccinations, and Vaidya 24 urgent care.",
  keywords: [
    "Sarwajan VaidyaCare",
    "Vaidya 24 Bihar",
    "home nursing Patna",
    "immediate nurse home visit Patna",
    "IV drip at home Patna",
    "wound dressing at home Patna",
    "injection at home Patna",
  ],
  icons: {
    icon: assetPath("/images/vaidya24-icon.png"),
    apple: assetPath("/images/vaidya24-icon.png"),
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY_INFO.legalName,
    title: `${COMPANY_INFO.shortBrand} — Immediate Home Nursing & Quick Bedside Care in Bihar`,
    description:
      "Immediate home nursing support for injections, IV drips, wound care, catheter care, nebulisation, blood tests, and Vaidya 24 elderly & urgent care.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F6B4E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans min-h-screen flex flex-col bg-brand-surface text-brand-ink pb-20 md:pb-0">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

