import type { Metadata } from "next";
import { Toolkit } from "../components/resume-sections";
import { toolkit } from "../portfolio";
export const metadata: Metadata = { title: "Technical skills", description: `Wisdom Okechukwu’s technical skills: ${toolkit.flatMap(group => group.skills.map(skill => skill.name)).join(", ")}.`, alternates: { canonical: "/skills" } };
export default function SkillsPage() { return <Toolkit/>; }
