import useReveal from "../useReveal";

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="M3 6.5l9 6.5 9-6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

export default function Contact() {
  const [ref, visible] = useReveal();
  return (
    <section id="contact">
      <div className="container">
        <div className="eyebrow">Contact</div>
        <h2 className="section-title">Let's connect</h2>
        <p className="section-sub">
          Open to mentorship conversations, IEEE collaboration, and hardware project ideas.
        </p>

        <div ref={ref} className={`reveal contact-grid ${visible ? "visible" : ""}`}>
          
          {/* Email Link (Fixed <a tag) */}
          <a 
            className="card contact-card"
            href="mailto:muhammadahmedraza445@gmail.com"
          >
            <span className="contact-icon">
              <EmailIcon />
            </span>
            <span>
              <span className="contact-label">Email</span>
              <span className="contact-value">muhammadahmedraza445@gmail.com</span>
            </span>
          </a>

          {/* LinkedIn Link (Fixed <a tag) */}
          <a 
            className="card contact-card"
            href="https://linkedin.com/in/muhammad-ahmed-raza-a16b2a2b3"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon">
              <LinkedInIcon />
            </span>
            <span>
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">linkedin.com/in/muhammad-ahmed-raza-a16b2a2b3</span>
            </span>
          </a>

        </div>
      </div>
    </section>
  );
}