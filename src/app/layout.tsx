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
    default: `${COMPANY_INFO.shortBrand} — Home Healthcare, Doctor Consultation & Vaidya 24 | Patna`,
    template: `%s | ${COMPANY_INFO.shortBrand}`,
  },
  description:
    "Independent healthcare platform operated by SARWAJAN VAIDYACARE HEALTH PRIVATE LIMITED in Patna, Bihar. Home nursing, doctor consultation, Ayurvedic wellness, and Vaidya 24 elderly & emergency coordination.",
  keywords: [
    "Sarwajan VaidyaCare",
    "Vaidya 24 Bihar",
    "home healthcare Patna",
    "elderly care Patna",
    "doctor consultation Patna",
    "Ayurvedic wellness Bihar",
    "home nursing Patna",
  ],
  icons: {
    icon: assetPath("/images/vaidya24-icon.png"),
    apple: assetPath("/images/vaidya24-icon.png"),
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY_INFO.legalName,
    title: `${COMPANY_INFO.shortBrand} — Trusted Home & Holistic Healthcare in Bihar`,
    description:
      "Home healthcare, tele-consultation, Ayurvedic wellness, and Vaidya 24 elderly care & emergency response coordination.",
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

