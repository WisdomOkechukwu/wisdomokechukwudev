import type { Metadata } from "next";
import { Profile, Toolkit } from "../components/resume-sections";
export const metadata: Metadata = { title: "About", description: "About Wisdom Okechukwu: fullstack software engineer building secure payment, fraud prevention, and government platforms. Background, education, and technical skills.", alternates: { canonical: "/about" } };
export default function AboutPage() { return <><Profile/><Toolkit/></>; }
