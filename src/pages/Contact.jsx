import PageTransition from '../components/PageTransition'
import EnvelopeForm from '../framer/EnvelopeForm'
import '../framer/styles.css'

// Inline brand SVGs (Lucide doesn't include brand icons)
const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)


export default function Contact() {
  const handleFormSubmit = async (data) => {
    console.log("Contact form submitted:", data)
    // Simulate API call latency
    await new Promise((resolve) => setTimeout(resolve, 1500))
  }

  return (
    <PageTransition>
      <section className="section">
        <div className="container contact-wrap">

          {/* Header */}
          <div className="contact-header">
            <div className="section-label"><span>// message system</span></div>
            <h1 className="contact-title">
              let's connect<span style={{ color: 'var(--accent)' }}>.</span>
            </h1>
            <p className="contact-subtitle">
              open to opportunities, collabs, and interesting conversations.
            </p>
          </div>

          <div className="contact-layout">
            {/* Left: Form */}
            <div className="contact-form-wrap">
              <div className="envelope-scaler">
                <EnvelopeForm
                  title="Send a Message"
                  firstSlotName="name"
                  firstSlotPlaceHolder="Your Name"
                  firstSlotType="text"
                  secondSlotName="email"
                  secondSlotPlaceHolder="Your Email"
                  secondSlotType="email"
                  onSubmit={handleFormSubmit}
                />
              </div>
            </div>

            {/* Right: Info */}
            <aside className="contact-info">
              <div className="contact-info-block">
                <p className="contact-info-label font-code">// reach me at</p>
                <div className="contact-info-links">
                  <a
                    href="https://github.com/chandraprakxsh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label="GitHub"
                  >
                    <GithubIcon />
                    <span className="font-code">[ github ]</span>
                    <span className="contact-social-handle">@chandraprakxsh</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/chandra-prakash-45313b241/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-link"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon />
                    <span className="font-code">[ linkedin ]</span>
                    <span className="contact-social-handle">@chandra-prakash</span>
                  </a>
                </div>
              </div>

              <div className="contact-info-block">
                <p className="contact-info-label font-code">// availability</p>
                <div className="contact-avail">
                  <span className="status-tag active">
                    <span className="status-dot" />
                    [ available for opportunities ]
                  </span>
                  <p className="contact-avail-note font-code">
                    open to internships, projects,<br />and creative collabs.
                  </p>
                </div>
              </div>

              <div className="contact-info-block">
                <p className="contact-info-label font-code">// location</p>
                <p className="contact-location font-code">Hyderabad, Telangana, India</p>
              </div>

              <div className="contact-info-block">
                <p className="contact-info-label font-code">// resume</p>
                <button
                  className="contact-resume-btn btn-ghost"
                  disabled
                  title="Coming soon"
                  aria-label="Resume download (coming soon)"
                >
                  [ download resume ] (coming soon)
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        .contact-wrap { max-width: 1100px; }
        .contact-header { margin-bottom: 48px; }
        .contact-title {
          font-size: clamp(2.2rem, 5vw, 3.8rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--text);
          margin-bottom: 12px;
        }
        .contact-subtitle {
          font-size: 1rem;
          color: var(--text-muted);
        }
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 48px;
          align-items: start;
        }
         .contact-form { display: flex; flex-direction: column; gap: 20px; }
        .contact-field { display: flex; flex-direction: column; gap: 6px; }
        .contact-label {
          font-size: 0.68rem;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .contact-input-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 6px;
        }
        .contact-textarea-wrap { align-items: flex-start; }
        .contact-prompt {
          font-size: 0.82rem;
          color: var(--accent);
          flex-shrink: 0;
        }
        .contact-input {
          background: transparent;
          border: none;
          outline: none;
          color: var(--text);
          font-size: 0.85rem;
          width: 100%;
          resize: none;
          line-height: 1.6;
        }
        .contact-input::placeholder { color: var(--text-faint); opacity: 0.6; }
        .contact-textarea { resize: none; }
        .contact-submit {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--accent);
          border: 1px solid rgba(255, 77, 109, 0.4);
          border-radius: 6px;
          padding: 10px 20px;
          font-size: 0.8rem;
          letter-spacing: 0.04em;
          transition: background var(--t-fast) var(--ease),
                      box-shadow var(--t-fast) var(--ease);
          align-self: flex-start;
          margin-top: 8px;
        }
        .contact-submit:hover:not(:disabled) {
          background: rgba(255, 77, 109, 0.12);
          box-shadow: 0 0 16px rgba(255, 77, 109, 0.15);
        }
        .contact-submit:disabled { opacity: 0.6; }
        .contact-success { display: flex; flex-direction: column; gap: 0; font-size: 0.85rem; }

        /* Info panel */
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 28px;
          position: sticky;
          top: 100px;
        }
        .contact-info-block { display: flex; flex-direction: column; gap: 12px; }
        .contact-info-label {
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--text-faint);
          text-transform: lowercase;
        }
        .contact-info-links { display: flex; flex-direction: column; gap: 8px; }
        .contact-social-link {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--text-muted);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 12px 14px;
          transition: color var(--t-fast) var(--ease),
                      border-color var(--t-fast) var(--ease),
                      background var(--t-fast) var(--ease);
        }
        .contact-social-link:hover {
          color: var(--accent);
          border-color: var(--accent-mid);
          background: var(--accent-soft);
        }
        .contact-social-link--disabled {
          opacity: 0.5;
        }
        .contact-social-link .font-code { font-size: 0.75rem; }
        .contact-social-handle {
          font-size: 0.78rem;
          color: var(--text-faint);
          margin-left: auto;
        }
        .contact-avail { display: flex; flex-direction: column; gap: 10px; }
        .contact-avail-note {
          font-size: 0.72rem;
          color: var(--text-faint);
          letter-spacing: 0.02em;
          line-height: 1.7;
        }
        .contact-location {
          font-size: 0.82rem;
          color: var(--text-muted);
          letter-spacing: 0.04em;
        }
        .contact-resume-btn {
          opacity: 0.5;
          font-size: 0.75rem;
          padding: 8px 14px;
        }
        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-code);
          font-size: 0.78rem;
          color: var(--text-muted);
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 10px 20px;
          transition: color var(--t-fast) var(--ease),
                      border-color var(--t-fast) var(--ease),
                      background var(--t-fast) var(--ease);
        }
        .btn-ghost:not(:disabled):hover {
          color: var(--accent);
          border-color: var(--accent-mid);
          background: var(--accent-soft);
        }

        .contact-form-wrap {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          min-height: 450px;
          width: 100%;
        }
        .envelope-scaler {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          overflow: visible;
        }

        @media (max-width: 900px) {
          .contact-layout { grid-template-columns: 1fr; }
          .contact-info { position: static; }
          .contact-info-links { flex-direction: row; flex-wrap: wrap; }
          .contact-social-link { flex: 1; min-width: 140px; }
          .contact-form-wrap {
            align-items: center;
          }
        }
        @media (max-width: 480px) {
          .envelope-scaler > div {
            transform: scale(0.85);
            transform-origin: center center;
          }
        }
        @media (max-width: 400px) {
          .envelope-scaler > div {
            transform: scale(0.78);
            transform-origin: center center;
          }
        }
        @media (max-width: 350px) {
          .envelope-scaler > div {
            transform: scale(0.70);
            transform-origin: center center;
          }
        }
      `}</style>
    </PageTransition>
  )
}
