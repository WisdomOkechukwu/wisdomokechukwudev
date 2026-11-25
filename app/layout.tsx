import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { profile } from "./portfolio";
import { ScrollNavigation } from "./components/scroll-navigation";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://wisdom-okechukwu-portfolio.flourishingblueberry6.chatgpt.site"),
  title: "Wisdom Okechukwu — Fullstack Software Engineer",
  description: "Wisdom Okechukwu’s work in secure payment systems, fraud prevention, and fullstack web platforms.",
  openGraph: { images: ["/wisdom-sweatshirt.webp"] },
  icons: { icon: "/wisdom-logo.jpg" },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body><ScrollNavigation/><a className="skip" href="#main">Skip to content</a>
    <header className="mast"><div className="wrap mast-inner">
      <Link className="brand" href="/#main" aria-label="Wisdom Okechukwu homepage">
        <Image src="/wisdom-logo.jpg" alt="" width={48} height={48} unoptimized priority/>
      </Link>
      <nav aria-label="Main navigation"><Link href="/#about">About</Link><Link href="/#work">Work</Link><Link href="/#experience">Experience</Link><Link href="/#contact">Contact</Link></nav>
      <a className="resume-button" href={profile.resume} download>Résumé</a>
    </div></header>
    <main id="main">{children}</main>
    <footer><div className="wrap"><span>Wisdom Okechukwu</span><a href="#main">Back to top</a></div></footer>
  </body></html>;
}
