import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "@/styles/globals.css";
import { Chrome } from "@/components/ui/Chrome";
import { OverlayProvider } from "@/components/overlays/OverlayProvider";
import { themeScript } from "@/components/ThemeToggle";
import { profile, site } from "@/data/profile";
import { socials } from "@/data/socials";
import { education } from "@/data/education";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${profile.name}` },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  keywords: [
    profile.name,
    "Upcoming Engineer",
    "Electronics and Communication Engineering",
    "ServiceNow Developer",
    "AI/ML",
    "VLSI",
    "IoT",
    "Software Developer",
    "KL University Hyderabad",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.brand,
    title: site.title,
    description: site.description,
    firstName: "Nishith Reddy",
    lastName: "Adapa",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090b" },
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.identity,
  description: site.description,
  url: site.url,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
  alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
  knowsAbout: profile.interests,
  sameAs: socials.filter((s) => s.id !== "email").map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <Chrome>
          <OverlayProvider>{children}</OverlayProvider>
        </Chrome>
      </body>
    </html>
  );
}
