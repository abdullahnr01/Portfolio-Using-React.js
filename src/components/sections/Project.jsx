import { RevealOnScroll } from "../RevealOnScroll";

const projects = [
  { number: "01", name: "Dentist UI Website", type: "FRONTEND UI DESIGN", description: "A modern dental clinic website interface designed to present services clearly and make the patient experience easy to navigate.", stack: ["React", "Tailwind CSS", "Bootstrap", "CSS Modules"], url: "https://github.com/abdullahnr01/Dentist-UI-Using-React.js", actions: true },
  { number: "02", name: "Social Media Web-App", type: "MERN STACK PROJECT", description: "A MERN stack social media app with real-time features powered by Socket.IO and a responsive Tailwind CSS interface.", stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Socket.IO"], url: "https://github.com/abdullahnr01/Social_Media_Project_MERN_Stack", actions: true },
  { number: "03", name: "Teacher Student Portal", type: "MERN STACK PROJECT", description: "A full-stack portal that brings teacher and student tools together in one streamlined learning platform.", stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Bootstrap"], url: "https://github.com/abdullahnr01/Student_Portal_MERN_Stack_Project", actions: true },
  { number: "04", name: "E-commerce Web App", type: "ONLINE STORE", description: "A storefront concept with product discovery and a streamlined shopping experience across screen sizes.", stack: ["HTML", "CSS", "JavaScript"], actions: true },
  { number: "05", name: "AI RAG Assistant", type: "AI / RAG PROJECT", description: "An AI assistant concept that retrieves relevant context from a knowledge base to support more grounded responses.", stack: ["RAG", "Generative AI", "Knowledge Retrieval"], actions: true },
  { number: "06", name: "Team Dashboard", type: "NEXT.JS PROJECT", description: "A Next.js team dashboard for organizing tasks, tracking project progress, and keeping team updates in one place.", stack: ["Next.js", "React", "Express", "MongoDB", "Tailwind CSS"], actions: true },
];

export const Projects = () => (
  <section id="projects" className="section-wrap content-section projects-section">
    <RevealOnScroll>
      <div className="section-heading projects-heading"><div><p className="eyebrow">PROJECTS</p><h2>Web experiences,<br /><span>built with purpose.</span></h2></div><p>From responsive interfaces to full-stack portals and AI concepts, each project explores a practical way to make digital experiences better.</p></div>
      <div className="project-grid">{projects.map(project => <article className="project-card" key={project.number}><div className="project-topline"><span>{project.number} / 06</span></div><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>{project.actions && <div className="project-actions">{project.liveUrl ? <a className="project-button project-button-live" href={project.liveUrl} target="_blank" rel="noreferrer">Open Live</a> : <button className="project-button project-button-live" type="button" disabled title="Live demo link has not been added yet">Open Live</button>}{project.url ? <a className="project-button project-button-primary" href={project.url} target="_blank" rel="noreferrer">GitHub Link</a> : <button className="project-button project-button-primary project-button-unavailable" type="button" disabled title="GitHub link has not been added yet">GitHub Link</button>}</div>}</article>)}</div>
    </RevealOnScroll>
  </section>
);
