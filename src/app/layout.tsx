import type { Metadata } from "next";
import { Shantell_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";

const shantellSans = Shantell_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.marykamau.org"),
  title: {
    default: "Mary Wambui Kamau | Child Protection & Education Systems Leader",
    template: "%s | Mary Wambui Kamau",
  },
  description:
    "Kenyan child-protection and education systems leader with 12+ years directing national care reform, child-welfare operations and TVET programs.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mary Wambui Kamau",
    locale: "en_KE",
    title: "Mary Wambui Kamau | Child Protection & Education Systems Leader",
    description:
      "12+ years directing national care reform, child-welfare operations and technical vocational education programs in Kenya.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mary Wambui Kamau | Child Protection & Education Systems Leader",
    description:
      "12+ years directing national care reform, child-welfare operations and TVET programs in Kenya.",
  },
  robots: { index: true, follow: true },
  verification: {
    google: "kxurSQXMNFUl0Jxg__Yom9WlNCWC7GO9R9lDjC-DPqY",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mary Wambui Kamau",
  url: "https://www.marykamau.org",
  jobTitle: "Child Protection & Education Systems Leader",
  nationality: "Kenyan",
  sameAs: [
    // Replace with her real profile(s), or delete this array if you don't have one
    "https://www.linkedin.com/in/mary-kamau-ma-8b1ba191/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${shantellSans.variable} ${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <PageLoader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}