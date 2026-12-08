import { RevealOnScroll } from "../RevealOnScroll";
import { scrollToSection } from "../../utils/navigation";

export const Home = () => {
  const handlePointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${(-y * 8).toFixed(1)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x * 10).toFixed(1)}deg`);
  };

  const resetPointerTilt = (event) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
  <section id="home" className="hero section-wrap">
    <div className="hero-grid" aria-hidden="true" />
    <RevealOnScroll>
      <div className="hero-content">
        <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
        <h1>Building thoughtful<br /><span>digital experiences.</span></h1>
        <p className="hero-copy">Hey, I’m <strong>Abdullah Nadeem</strong> — a full-stack developer focused on creating useful, polished web applications from idea to launch.</p>
        <div className="hero-actions">
          <a href="/" onClick={event => scrollToSection(event, "projects")} className="button button-primary">Explore my work <span>↗</span></a>
          <a href="/" onClick={event => scrollToSection(event, "contact")} className="button button-quiet">Let’s talk <span>→</span></a>
        </div>
      </div>
    </RevealOnScroll>
    <div className="code-stage" aria-hidden="true" onPointerMove={handlePointerMove} onPointerLeave={resetPointerTilt}>
      <div className="code-halo" />
      <div className="code-window">
        <div className="code-window-bar"><span className="window-dots"><i /><i /><i /></span><span>portfolio.js</span><span className="window-status">●</span></div>
        <div className="code-lines">
          <p><i>01</i><span className="code-line-text code-line-1"><span className="code-purple">const</span> developer <b>=</b> &#123;</span></p>
          <p><i>02</i><span className="code-line-text code-line-2"><span className="code-key">&nbsp;&nbsp;name:</span> <span className="code-green">"Abdullah"</span>,</span></p>
          <p><i>03</i><span className="code-line-text code-line-3"><span className="code-key">&nbsp;&nbsp;role:</span> <span className="code-green">"Software Engineer"</span>,</span></p>
          <p><i>04</i><span className="code-line-text code-line-4"><span className="code-key">&nbsp;&nbsp;stack:</span> [<span className="code-green">"MERN"</span>, <span className="code-green">"AI"</span>],</span></p>
          <p><i>05</i><span className="code-line-text code-line-5"><span className="code-key">&nbsp;&nbsp;focus:</span> <span className="code-green">"Building useful software"</span></span></p>
          <p><i>06</i><span className="code-line-text code-line-6">&#125;;</span><span className="code-cursor" /></p>
        </div>
        <div className="code-window-foot"><span>MAIN · PORTFOLIO</span><span>JS&nbsp;&nbsp; UTF-8</span></div>
      </div>
      <span className="code-float code-float-top">&lt;/&gt; <b>CREATE</b></span>
      <span className="code-float code-float-bottom">IDEA <b>→</b> PRODUCT</span>
    </div>
  </section>
  );
};
