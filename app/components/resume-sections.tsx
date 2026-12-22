import Image from "next/image";
import { StoryNavigation } from "./story-navigation";
import { WorkIcon } from "./work-icon";
import { highlights, profile, roles, site, toolkit } from "../portfolio";

export function Work() {
  return <section className="wrap section work" id="work">
    <header className="section-heading"><h2>Selected work</h2><p>Three systems I’ve built across payments, crypto, fraud prevention, and secure platforms.</p></header>
    <div className="highlight-list">{highlights.map(({ name, description, icon, role }) => <article key={name}>
      <a href={`#work-${role}`}>
        <WorkIcon kind={icon}/>
        <h3>{name}</h3><p>{description}</p>
        <span className="highlight-more">At {roles.find(item => item.id === role)?.company}<span aria-hidden="true">→</span></span>
      </a>
    </article>)}</div>
  </section>;
}

const toolLogos = new Map(toolkit.flatMap(group => group.skills.map(tool => [tool.name, tool.logo] as const)));
toolLogos.set("JavaScript", "javascript");

export function Experience() {
  return <section className="experience section" id="experience" aria-labelledby="experience-title">
    <div className="wrap">
      <header className="career-heading">
        <h2 id="experience-title">Experience</h2>
        <a href={profile.resume} download>Download résumé</a>
      </header>
      <StoryNavigation stories={roles.map(({ id, company }) => ({ id, company }))}/>
      <div className="story-rail" role="region" aria-label="Employment stories" tabIndex={0}>
        {roles.map(role => <article className="career-story" id={`work-${role.id}`} key={role.id} tabIndex={-1} aria-labelledby={role.id}>
          <a className="story-cover" href={`#work-${role.id}`} aria-label={`View responsibilities at ${role.company}`}>
            <p>{role.dates}</p>
            <div><h3 id={role.id}>{role.company}</h3><p>{role.title}</p></div>
          </a>
          <div className="story-body">
            <h4>{role.headline}</h4>
            <p>{role.story}</p>
            <ul className="role-tools" aria-label="Tools used">{role.tools.map(tool => {
              const logo = toolLogos.get(tool);
              return <li key={tool}>
                {logo && <Image src={`/tool-logos/${logo}.svg`} alt="" width={24} height={24} unoptimized/>}
                {tool}
              </li>;
            })}</ul>
            <a className="open-story" href={`#work-${role.id}`}>View responsibilities</a>
            <div className="role-breakdown">
              <h5>Responsibilities at {role.company}</h5>
              <ul>{role.contributions.slice(1).map(point => <li key={point}>{point}</li>)}</ul>
              <a className="close-story" href="#experience">Show less</a>
            </div>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

export function Profile() {
  return <section className="about-section section" id="about"><div className="wrap about-grid">
    <h2>About me</h2><div><p className="statement">I build the systems that move money and keep it safe.</p>
    <p>I’m Wisdom, a full stack software engineer with 5+ years in fintech. I’ve shipped payment, wallet, and crypto infrastructure handling millions in daily transactions, integrated 15+ tokens across multiple blockchain networks with Fireblocks, and built fault-tolerant webhook delivery for business customers. Along the way, my work has cut fraudulent activity by 92%, brought in ~$200,000 in new revenue, and kept a government platform at 99.9% uptime.</p>
    <p>I work across the stack with Laravel, Node.js, TypeScript, React, and Vue on AWS and Azure, and I’m looking for a role that challenges me and where I can bring real value to the team and product.</p>
    <p className="education"><strong>{site.education.degree}</strong><br/>{site.education.school} · {site.education.dates}</p></div>
  </div></section>;
}

export function Toolkit() {
  const tools = toolkit.flatMap(({ skills }) => skills).filter(tool => tool.logo);
  return <section className="wrap section tools" id="toolkit">
    <h2 className="tools-heading">Technical skills</h2>
    <div className="tools-window" aria-hidden="true">
      <div className="tools-track">
        {[0, 1].map(copy => <div className="tools-group" key={copy}>
          {tools.map(tool => <span className="tool-mark" key={tool.name}>
            <Image src={`/tool-logos/${tool.logo}.svg`} alt="" width={36} height={36} unoptimized loading="eager" fetchPriority="low"/>
            {tool.name}
          </span>)}
        </div>)}
      </div>
    </div>
    <dl>
      {toolkit.map(({ group, skills }) => <div key={group}><dt>{group}</dt><dd>{skills.map(tool => tool.name).join(", ")}</dd></div>)}
      <div><dt>Specialties</dt><dd>{site.specialties}</dd></div>
    </dl>
  </section>;
}

export function Contact() {
  return <section className="contact-section" id="contact"><div className="wrap contact-grid">
    <div><h2>Get in touch.</h2><p>For engineering roles and project enquiries.</p></div>
    <div className="contacts">
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <a href={profile.linkedinUrl}>Connect on LinkedIn</a>
      <a href={profile.resume} download>Download my résumé</a>
    </div>
  </div></section>;
}
