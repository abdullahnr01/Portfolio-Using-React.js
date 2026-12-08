import { RevealOnScroll } from "../RevealOnScroll";

const groups = [
  { title: "Frontend", skills: ["React", "Next.js", "JavaScript", "HTML & CSS", "Tailwind CSS", "Bootstrap"] },
  { title: "Backend", skills: ["Node.js", "Express.js", "MongoDB", "SQL", "REST APIs", "Stripe"] },
  { title: "AI & Data", skills: ["Generative AI", "RAG", "Agentic AI"] },
];

export const About = () => (
  <section id="about" className="section-wrap content-section about-section">
    <RevealOnScroll>
      <div className="about-topline"><p className="eyebrow">ABOUT ME</p></div>
      <div className="about-layout">
        <div className="about-profile">
          <h2>Software Engineer<br /><span>by design.</span></h2>
          <p className="about-lead">I build modern web applications with clean interfaces, reliable backend systems, and thoughtful user experiences.</p>
          <p className="about-support">My focus spans full-stack development and emerging AI—turning complex ideas into practical, maintainable software.</p>
          <div className="about-principles"><span>01 / FULL-STACK DEVELOPMENT</span><span>02 / AI-POWERED PRODUCTS</span></div>
        </div>
        <div className="skills-panel">
          <div className="skills-panel-head"><p className="eyebrow">MY TOOLKIT</p><span>CORE SKILLS · 03 AREAS</span></div>
          {groups.map((group, index) => <div className="skill-group" key={group.title}><h3><span>0{index + 1}</span>{group.title}</h3><div className="skill-list">{group.skills.map((skill, skillIndex) => <span className="skill-chip" style={{ "--chip-index": skillIndex }} key={skill}>{skill}</span>)}</div></div>)}
        </div>
      </div>
    </RevealOnScroll>
  </section>
);
