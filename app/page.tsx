import Image from "next/image";
import { Contact, Experience, Profile, Toolkit, Work } from "./components/resume-sections";
import { roles } from "./portfolio";

export default function Home() {
  return <div className="home-flow">
    <div className="home-opening">
      <section className="cover" aria-labelledby="name">
        <div className="poster">
          <div className="poster-art">
            <div className="sun" aria-hidden="true"/>
            <h1 id="name"><span className="given">Wisdom</span> <span className="family">Okechukwu</span></h1>
            <Image className="portrait" src="/wisdom-sweatshirt.webp" alt="Wisdom wearing a cobalt crewneck sweatshirt" width={1045} height={1300} priority unoptimized sizes="(max-width: 680px) 78vw, 37vw"/>
            <div className="portrait-ink" aria-hidden="true"><span className="family">Okechukwu</span></div>
          </div>
          <div className="cover-caption">
            <div className="cover-role"><p>Fullstack <br/>Software Engineer</p></div>
            <div className="cover-intro"><p>I build secure payment systems, fraud detection tools, and web platforms.</p><a href="#work"><span>Explore my work</span><span className="scroll-cue" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v16M6 14l6 6 6-6"/></svg></span></a></div>
          </div>
        </div>
      </section>
      <div className="credits-strip"><div className="wrap"><p>Where I’ve worked</p><nav aria-label="Explore experience by company">{roles.map(role=><a href={`#work-${role.id}`} key={role.id}>{role.company}</a>)}</nav></div></div>
    </div>
    <Work/><Experience/><Profile/><Toolkit/><Contact/>
  </div>;
}
