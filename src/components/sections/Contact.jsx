import { RevealOnScroll } from "../RevealOnScroll";

export const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="contact-inner">
      <RevealOnScroll>
        <div className="contact-layout">
          <div className="contact-intro">
            <p className="contact-kicker"><span /> LET’S CONNECT</p>
            <h2>Have a good<br /><span>one in mind?</span></h2>
            <p className="contact-copy">Have a project, collaboration, or idea? Tell me about it. I’d love to hear what you’re working on.</p>
            <p className="contact-index">LAHORE, PAKISTAN <span>·</span> AVAILABLE WORLDWIDE</p>
          </div>
          <div className="contact-list" aria-label="Contact Abdullah">
            <a className="contact-row" href="https://wa.me/923084741396" target="_blank" rel="noreferrer">
              <span className="contact-row-number">01</span>
              <span className="contact-row-content"><span>WHATSAPP</span><strong>+92 308 4741396</strong><small>Start a conversation</small></span>
            </a>
            <a className="contact-row" href="mailto:mabdullah78635202@gmail.com?subject=Let%27s%20work%20together">
              <span className="contact-row-number">02</span>
              <span className="contact-row-content"><span>EMAIL</span><strong>mabdullah78635202@gmail.com</strong><small>Send a project enquiry</small></span>
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  </section>
);
