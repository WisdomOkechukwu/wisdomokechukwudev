import type { Metadata } from "next";
import { Contact } from "../components/resume-sections";
export const metadata: Metadata = { title: "Contact", description: "Contact Wisdom Okechukwu about engineering roles and projects by email or LinkedIn, or download the résumé.", alternates: { canonical: "/contact" } };
export default function ContactPage() { return <Contact/>; }
