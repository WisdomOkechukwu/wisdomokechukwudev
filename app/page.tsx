import type { CSSProperties } from "react";
import Image from "next/image";
import { Contact, Experience, Profile, Toolkit, Work } from "./components/resume-sections";
import { profile, roles, site, toolkit } from "./portfolio";

// Structured data so search engines and AI assistants can identify Wisdom, the roles held, and how to get in touch.
const person = {
  "@type": "Person", "@id": `${site.url}/#person`, name: site.name, jobTitle: site.jobTitle, description: site.description,
  url: `${site.url}/`, image: `${site.url}/wisdom-sweatshirt.webp`, email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressCountry: "NG" },
  worksFor: { "@type": "Organization", name: roles[0].company },
  alumniOf: { "@type": "CollegeOrUniversity", name: site.education.school },
  knowsAbout: [...toolkit.flatMap(group => group.skills.map(skill => skill.name)), ...site.specialties.split(", ")],
  hasOccupation: roles.map(role => ({ "@type": "Occupation", name: `${role.title}, ${role.company}`, description: role.focus, skills: role.tools.join(", ") })),
};
const structuredData = { "@context": "https://schema.org", "@graph": [
  { "@type": "ProfilePage", "@id": `${site.url}/#page`, url: `${site.url}/`, name: `${site.name} — ${site.jobTitle}`, mainEntity: { "@id": person["@id"] } },
  person,
  { "@type": "WebSite", "@id": `${site.url}/#website`, url: `${site.url}/`, name: site.name, author: { "@id": person["@id"] } },
] };

// Split a word into letters so each one can animate in on its own beat.
const letters = (word: string, offset = 0) => [...word].map((letter, i) => <span className="ch" style={{ "--i": i + offset } as CSSProperties} key={i}>{letter}</span>);

export default function Home() {
  return <div className="home-flow">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}/>
    <div className="home-opening">
      <section className="cover" aria-labelledby="name">
        <div className="poster">
          <div className="poster-art">
            <div className="name-block"><h1 id="name"><span className="sr-only">Wisdom Okechukwu</span><span className="given" aria-hidden="true">{letters("Wisdom")}</span><span className="family" aria-hidden="true">{letters("Okechukwu", 3)}</span></h1><p className="role">Software Engineer</p></div>
            <Image className="portrait" src="/wisdom-sweatshirt.webp" alt="Wisdom wearing a cobalt crewneck sweatshirt" width={1045} height={1300} preload unoptimized sizes="(max-width: 680px) 80vw, 40vw"/>
            {/* Same block again, painted in paper colour and masked to the portrait, so the name knocks out where it crosses the sweatshirt. */}
            <div className="portrait-ink" aria-hidden="true"><div className="name-block"><span className="given">{letters("Wisdom")}</span><span className="family">{letters("Okechukwu", 3)}</span><span className="role">Software Engineer</span></div></div>
          </div>
        </div>
      </section>
      <div className="credits-strip"><div className="wrap"><p>Where I’ve worked</p><nav aria-label="Explore experience by company">{roles.map(role=><a href={`#work-${role.id}`} key={role.id}>{role.company}</a>)}</nav></div></div>
    </div>
    <Work/><Profile/><Toolkit/><Experience/><Contact/>
  </div>;
}
