import type { Metadata } from "next";
import { Work, Experience } from "../components/resume-sections";
import { roles } from "../portfolio";
export const metadata: Metadata = { title: "Engineering work", description: `Wisdom Okechukwu’s engineering work across payments, fraud detection, and secure APIs at ${new Intl.ListFormat("en").format(roles.map(role => role.company))}.`, alternates: { canonical: "/project" } };
export default function WorkPage() { return <><Work/><Experience/></>; }
