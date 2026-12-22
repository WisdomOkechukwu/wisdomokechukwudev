import Link from "next/link";
import { notFound } from "next/navigation";
import { roles } from "../../portfolio";

type Props = { params: Promise<{slug: string}> };
export function generateStaticParams() { return roles.map(role => ({ slug: role.id })); }
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const role = roles.find(item => item.id === slug);
  if (!role) return { title: "Experience" };
  return { title: `${role.title} at ${role.company}`, description: `Wisdom Okechukwu, ${role.title} at ${role.company} (${role.dates}): ${role.focus}. ${role.contributions[0]}`, alternates: { canonical: `/project/${role.id}` } };
}
export default async function RolePage({params}: Props) {
  const {slug} = await params;
  const role = roles.find(item => item.id === slug);
  if (!role) notFound();
  return <article className="wrap section role-page">
    <Link href="/#experience">All experience</Link><h1>{role.company}</h1>
    <p className="statement">{role.focus}</p><p>{role.title} · {role.dates}</p>
    <ul>{role.contributions.map(item => <li key={item}>{item}</li>)}</ul><p>{role.tools.join(" / ")}</p>
  </article>;
}
