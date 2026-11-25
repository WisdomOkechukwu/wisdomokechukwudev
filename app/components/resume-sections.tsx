import Image from "next/image";
import { WorkIcon } from "./work-icon";
import { highlights, profile, roles, toolkit } from "../portfolio";

export function Work() {
  return <section className="wrap section work" id="work">
    <header className="section-heading"><h2>Selected work</h2><p>Three systems I’ve built across payments, fraud prevention, and API security.</p></header>
    <div className="highlight-list">{highlights.map(({ name, description, icon }) => <article key={name}>
      <WorkIcon kind={icon}/>
      <h3>{name}</h3><p>{description}</p>
    </article>)}</div>
  </section>;
}

const toolLogos = new Map(toolkit.flatMap(group => group.skills.map(tool => [tool.name, tool.logo] as const)));
toolLogos.set("React", "react");

export function Experience() {
  return <section className="experience section" id="experience" aria-labelledby="experience-title">
    <div className="wrap">
      <header className="career-heading">
        <h2 id="experience-title">Experience</h2>
        <a href={profile.resume} download>Download résumé</a>
      </header>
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
    <h2>About me</h2><div><p className="statement">I build secure web platforms for people moving money and accessing information.</p>
    <p>I’m Wisdom, a fullstack software engineer with over five years of experience. My work spans payment processing, fraud prevention, and government platforms. I lead technical teams and work across the API, the interface, and the cloud services behind them.</p>
    <p>I want to bring that experience to e-commerce, building platforms that keep customers and their transactions safe.</p>
    <p className="education"><strong>B.Sc. Computer Science</strong><br/>Covenant University · Aug 2015 – Jul 2019</p></div>
  </div></section>;
}

export function Toolkit() {
  const tools = toolkit.flatMap(({ skills }) => skills);
  return <section className="wrap section tools" id="toolkit">
    <h2 className="tools-heading">Technical skills</h2>
    <div className="tools-window" aria-hidden="true">
      <div className="tools-track">
        {[0, 1].map(copy => <div className="tools-group" key={copy}>
          {tools.map(tool => <span className="tool-mark" key={tool.name}>
            <Image src={`/tool-logos/${tool.logo}.svg`} alt="" width={36} height={36} unoptimized loading="eager"/>
            {tool.name}
          </span>)}
        </div>)}
      </div>
    </div>
    <dl>
      {toolkit.map(({ group, skills }) => <div key={group}><dt>{group}</dt><dd>{skills.map(tool => tool.name).join(", ")}</dd></div>)}
      <div><dt>Specialties</dt><dd>Secure payment systems, API architecture, microservices, data protection, fraud prevention, CI/CD, Scrum and Kanban</dd></div>
    </dl>
  </section>;
}

export function Contact() {
  return <section className="contact-section" id="contact"><div className="wrap contact-grid">
    <div><h2>Get in touch.</h2><p>For engineering roles and project enquiries.</p></div>
    <div className="contacts">
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <a href={profile.whatsappUrl}>Message me on WhatsApp</a>
      <a href={profile.resume} download>Download my résumé</a>
    </div>
  </div></section>;
}
