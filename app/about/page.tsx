import type { Metadata } from "next";
import { Profile, Toolkit } from "../components/resume-sections";
export const metadata: Metadata = { title: "About", description: "About Wisdom Okechukwu: full stack software engineer building payment, wallet, crypto, and fraud-prevention systems. Background, education, and technical skills.", alternates: { canonical: "/about" } };
export default function AboutPage() { return <><Profile/><Toolkit/></>; }
