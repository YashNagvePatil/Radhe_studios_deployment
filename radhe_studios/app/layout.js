import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description = "Radhe Studios is a branding & digital marketing agency in Jalna, Maharashtra. Social media, SEO, Google & Meta ads, websites and content that grow your business. Call +91 8010608195.";

export const metadata = {
  metadataBase: new URL("https://www.radhestudios.com"),
  title: { default: "Radhe Studios | Branding & Digital Marketing Agency in Jalna", template: "%s | Radhe Studios" },
  description,
  alternates: { canonical: "https://www.radhestudios.com/" },
  openGraph: { title: "Radhe Studios", description, url: "https://www.radhestudios.com/", siteName: "Radhe Studios", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Radhe Studios", description },
  robots: { index: true, follow: true },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Radhe Studios",
  url: "https://www.radhestudios.com/",
  email: "info@radhestudios.com",
  telephone: "+91 8010608195",
  address: { "@type": "PostalAddress", streetAddress: "Shop No. 1, Shakun Plaza, Near Domino's Pizza, Mahyco Colony", addressLocality: "Jalna", addressRegion: "Maharashtra", postalCode: "431203", addressCountry: "IN" },
  areaServed: ["Jalna", "Chhatrapati Sambhajinagar", "Marathwada", "Maharashtra"],
  sameAs: ["https://www.instagram.com/radhe_studios/", "https://youtube.com/@radhestudiosindia"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-black`}>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-black text-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Navbar />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
