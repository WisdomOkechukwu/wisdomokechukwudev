import { highlights, profile, roles, site, toolkit } from "../portfolio";

export const dynamic = "force-static";

// Plain-text profile for AI assistants and agents (llmstxt.org), so they can read, summarise, and recommend Wisdom accurately.
export function GET() {
  const body = `# ${site.name}

> ${site.description}

${site.name} is a ${site.jobTitle.toLowerCase()} based in ${site.location}. Wisdom leads technical teams and works across APIs, interfaces, and the cloud services behind them, and wants to bring that experience to e-commerce platforms that keep customers and their transactions safe.

## Contact

- Email: ${profile.email}
- WhatsApp: ${profile.whatsappUrl}
- Résumé (PDF): ${site.url}${profile.resume}
- Website: ${site.url}/

## Experience

${roles.map(role => `### ${role.title}, ${role.company} (${role.dates})

${role.focus}. ${role.story}

${role.contributions.map(item => `- ${item}`).join("\n")}

Tools: ${role.tools.join(", ")}
Details: ${site.url}/project/${role.id}`).join("\n\n")}

## Selected work

${highlights.map(item => `- **${item.name}** (${roles.find(role => role.id === item.role)?.company}): ${item.description}`).join("\n")}

## Skills

${toolkit.map(group => `- ${group.group}: ${group.skills.map(skill => skill.name).join(", ")}`).join("\n")}
- Specialties: ${site.specialties}

## Education

- ${site.education.degree}, ${site.education.school} (${site.education.dates})

## Pages

- [Home](${site.url}/): overview, selected work, experience, skills, contact
- [About](${site.url}/about): background and skills
- [Engineering work](${site.url}/project): projects and full employment history
- [Technical skills](${site.url}/skills)
- [Contact](${site.url}/contact)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
