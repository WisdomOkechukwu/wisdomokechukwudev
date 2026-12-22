import Link from "next/link";
import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Archivo, Archivo_Black, Instrument_Serif, Work_Sans } from "next/font/google";
import { profile, site, toolkit } from "./portfolio";
import { ScrollNavigation } from "./components/scroll-navigation";
import "./globals.css";

const defaultTitle = `${site.name} — ${site.jobTitle}`;
const shareImage = { url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.jobTitle}` };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [site.name, site.jobTitle, "Backend Developer", "Lead Engineer", "Payments engineer", "Crypto", "Fraud prevention", "Fintech", "Remote",...toolkit.flatMap(group => group.skills.map(skill => skill.name))],
  alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "profile", firstName: "Wisdom", lastName: "Okechukwu", url: "/", siteName: site.name, locale: "en_US", title: defaultTitle, description: site.description, images: [shareImage] },
  twitter: { card: "summary_large_image", title: defaultTitle, description: site.description, images: [shareImage] },
  icons: { icon: { url: "/favicon-96.png", sizes: "96x96", type: "image/png" }, apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#fffdf6" };

const body = Work_Sans({ subsets: ["latin"], variable: "--font-body" });
const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-wide" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className={`${body.variable} ${display.variable} ${serif.variable} ${wide.variable}`}><body><ScrollNavigation/><a className="skip" href="#main">Skip to content</a>
    <header className="mast"><div className="wrap mast-inner">
      <Link className="brand" href="/#main" aria-label="Wisdom Okechukwu homepage">
        <Image src="/wisdom-logo-96.webp" alt="" width={48} height={48} unoptimized loading="eager"/>
      </Link>
      <nav aria-label="Main navigation"><Link href="/#work">Work</Link><Link href="/#about">About</Link><Link href="/#experience">Experience</Link><Link href="/#contact">Contact</Link></nav>
      <a className="resume-button" href={profile.resume} download>Résumé</a>
    </div></header>
    <main id="main">{children}</main>
    <footer><div className="wrap"><span>Wisdom Okechukwu</span><a href="#main">Back to top</a></div></footer>
  </body></html>;
}
