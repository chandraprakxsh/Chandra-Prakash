import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../components/PageTransition'
import InteractiveBook from '../framer/InteractiveBook'

gsap.registerPlugin(ScrollTrigger)

const SKILLS = {
  'AI / ML': ['PyTorch', 'CNN', 'ResNet-18', 'YOLO', 'Computer Vision', 'Image Classification', 'Regression Models', 'Transfer Learning'],
  'Web Dev': ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Streamlit'],
  'Languages': ['Python', 'Java', 'JavaScript', 'R', 'HTML', 'CSS'],
  'Tools': ['Git', 'GitHub', 'VS Code', 'WebStorm'],
}

const INTERESTS = [
  { label: 'Artificial Intelligence', code: 'AI' },
  { label: 'Deep Learning', code: 'DL' },
  { label: 'Computer Vision', code: 'CV' },
  { label: 'UI/UX Design', code: 'UX' },
  { label: 'Interactive Websites', code: 'WEB' },
  { label: 'Creative Coding', code: 'CC' },
]

const COURSEWORK = [
  'Machine Learning', 'Deep Learning', 'Data Analytics', 'Computer Vision',
  'Fuzzy Logic', 'Genetic Algorithms', 'R Programming', 'JavaScript',
  'Web Development', 'Servlets & JSP',
]

const SCHOOL_SUBJECTS = [
  'Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'
]

const SECONDARY_SUBJECTS = [
  'Mathematics', 'Science', 'Social Science', 'English', 'Sanskrit'
]

const MAGAZINE_COVER = {
  front: { src: '/book_back.jpg' },
  back: { src: '/book_front.jpg' }
}

const MAGAZINE_PAGES = [
  { image: { src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80' } },
  { image: { src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80' } },
  { image: { src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80' } },
  { image: { src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80' } }
]

export default function About() {
  const sectionsRef = useRef([])
  const [isBookOpen, setIsBookOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionsRef.current.forEach(el => {
        if (!el) return
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  const addRef = el => {
    if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el)
  }

  return (
    <PageTransition>
      <div className="container about-wrap">

        {/* ── PAGE HEADER ── */}
        <header className="about-header section" ref={addRef}>
          <div className="section-label"><span>// identity</span></div>
          <h1 className="about-title">
            about<span style={{ color: 'var(--accent)' }}>.</span>
          </h1>
          <p className="about-intro">
            hi, i'm chandra — an ai & machine learning student from hyderabad, india.
            i love building intelligent systems and turning complex ideas into clean,
            interactive experiences.
          </p>
        </header>

        {/* ── ORIGIN ── */}
        <section className="about-block" ref={addRef} aria-label="Origin">
          <div className="about-block-label font-code">[ origin ]</div>
          <div className="about-block-content">
            <div className="about-book-wrap">
              <InteractiveBook
                width={280}
                height={360}
                frontCover={MAGAZINE_COVER.front.src}
                backCover={MAGAZINE_COVER.back.src}
                innerPages={[
                  MAGAZINE_PAGES[0].image.src,
                  MAGAZINE_PAGES[1].image.src,
                  MAGAZINE_PAGES[2].image.src,
                  MAGAZINE_PAGES[3].image.src,
                ]}
                borderRadius={8}
                onStateChange={setIsBookOpen}
                shadow={{
                  color: "#000000",
                  opacity: 0.15,
                  blur: 16,
                  offsetX: 4,
                  offsetY: 8,
                  spread: 0
                }}
              />
            </div>
            <div className={`about-origin-text ${isBookOpen ? 'about-origin-text--pushed' : ''}`}>
              <p>
                i'm an undergraduate in artificial intelligence and machine learning,
                currently in my final year (graduating 2026). my interests span
                deep learning, computer vision, and building things for the web.
              </p>
              <p>
                i enjoy the intersection of engineering and aesthetics — from training
                neural networks for food recognition to crafting motion-driven portfolio
                sites that feel alive.
              </p>
              <p>
                when i'm not in front of a screen, i'm probably thinking about
                why the loss isn't converging.
              </p>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── EDUCATION ── */}
        <section className="about-block" ref={addRef} aria-label="Education">
          <div className="about-block-label font-code">[ education ]</div>
          <div className="about-edu-list">
            <div className="about-edu-card">
              <div className="about-edu-head">
                <div>
                  <h2 className="about-edu-degree">B.Tech — Artificial Intelligence &amp; Machine Learning</h2>
                  <p className="about-edu-school font-code">// undergraduate program · graduating 2026</p>
                </div>
                <div className="about-edu-gpa">
                  <span className="about-edu-gpa-val">9.22</span>
                  <span className="about-edu-gpa-sub font-code">CGPA / 10.0</span>
                </div>
              </div>
              <div className="about-edu-courses">
                <p className="about-edu-courses-label font-code">// relevant coursework</p>
                <div className="about-edu-courses-tags">
                  {COURSEWORK.map(c => <span key={c} className="chip">{c}</span>)}
                </div>
              </div>
            </div>

            <div className="about-edu-card">
              <div className="about-edu-head">
                <div>
                  <h2 className="about-edu-degree">Class XII Board / Intermediate Education (MPC)</h2>
                  <p className="about-edu-school font-code">// junior college / high school · graduated 2022</p>
                </div>
                <div className="about-edu-gpa">
                  <span className="about-edu-gpa-val">9.80</span>
                  <span className="about-edu-gpa-sub font-code">CGPA / 10.0</span>
                </div>
              </div>
              <div className="about-edu-courses">
                <p className="about-edu-courses-label font-code">// core focus areas</p>
                <div className="about-edu-courses-tags">
                  {SCHOOL_SUBJECTS.map(c => <span key={c} className="chip">{c}</span>)}
                </div>
              </div>
            </div>

            <div className="about-edu-card">
              <div className="about-edu-head">
                <div>
                  <h2 className="about-edu-degree">Class X Board / Secondary School Certificate</h2>
                  <p className="about-edu-school font-code">// secondary school education · graduated 2020</p>
                </div>
                <div className="about-edu-gpa">
                  <span className="about-edu-gpa-val">10.0</span>
                  <span className="about-edu-gpa-sub font-code">GPA / 10.0</span>
                </div>
              </div>
              <div className="about-edu-courses">
                <p className="about-edu-courses-label font-code">// core subjects</p>
                <div className="about-edu-courses-tags">
                  {SECONDARY_SUBJECTS.map(c => <span key={c} className="chip">{c}</span>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ── SKILLS ── */}
        <section className="about-block" ref={addRef} aria-label="Skills">
          <div className="about-block-label font-code">[ skills ]</div>
          <div className="about-skills-grid">
            {Object.entries(SKILLS).map(([group, items]) => (
              <div key={group} className="about-skill-group">
                <h3 className="about-skill-group-title font-code">{group}</h3>
                <div className="about-skill-tags">
                  {items.map(s => <span key={s} className="chip">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* ── INTERESTS ── */}
        <section className="about-block" ref={addRef} aria-label="Interests">
          <div className="about-block-label font-code">[ interests ]</div>
          <div className="about-interests-grid">
            {INTERESTS.map(({ label, code }) => (
              <div key={code} className="about-interest-card">
                <span className="about-interest-code font-code">{code}</span>
                <span className="about-interest-label">{label}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* ── CURRENTLY ── */}
        <section className="about-block about-currently" ref={addRef} aria-label="Currently">
          <div className="about-block-label font-code">[ currently ]</div>
          <div className="about-currently-content">
            <div className="about-currently-status">
              <span className="status-tag active">
                <span className="status-dot" />
                [ active ]
              </span>
            </div>
            <ul className="about-currently-list">
              {[
                'finalizing ai food calorie estimator project',
                'building recommendation engine (ml)',
                'learning more about transformer architectures',
                'graduating in 2026, seeking opportunities',
                'building this portfolio 🙂',
              ].map((item, i) => (
                <li key={i} className="about-currently-item font-code">
                  <span style={{ color: 'var(--accent)' }}>{'>'}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

      </div>

      <style>{`
        .about-wrap { max-width: 860px; }
        .about-header { padding-bottom: 0; }
        .about-title {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 700;
          letter-spacing: -0.04em;
          color: var(--text);
          margin-bottom: 20px;
        }
        .about-intro {
          font-size: 1.05rem;
          color: var(--text-muted);
          line-height: 1.75;
          max-width: 600px;
        }

        .about-block { padding: 48px 0; }
        .about-block-label {
          font-size: 0.75rem;
          letter-spacing: 0.08em;
          color: var(--accent);
          margin-bottom: 28px;
        }
        .about-block-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
        }
        .about-book-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 10px 0;
          overflow: visible;
        }
        .about-origin-text {
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.7s var(--ease-spring);
        }
        @media (min-width: 769px) {
          .about-origin-text--pushed {
            transform: translateX(140px);
          }
        }
        .about-origin-text p {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.75;
        }

        /* Education */
        .about-edu-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .about-edu-card {
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .about-edu-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .about-edu-degree {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 6px;
        }
        .about-edu-school {
          font-size: 0.75rem;
          color: var(--text-faint);
          letter-spacing: 0.04em;
        }
        .about-edu-gpa {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 2px;
          flex-shrink: 0;
        }
        .about-edu-gpa-val {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 700;
          color: var(--accent);
          letter-spacing: -0.03em;
          line-height: 1;
        }
        .about-edu-gpa-sub {
          font-size: 0.68rem;
          color: var(--text-faint);
          letter-spacing: 0.06em;
        }
        .about-edu-courses-label {
          font-size: 0.72rem;
          color: var(--text-faint);
          letter-spacing: 0.04em;
          margin-bottom: 12px;
        }
        .about-edu-courses-tags { display: flex; flex-wrap: wrap; gap: 6px; }

        /* Skills */
        .about-skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }
        .about-skill-group-title {
          font-size: 0.72rem;
          color: var(--text-faint);
          letter-spacing: 0.06em;
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        .about-skill-tags { display: flex; flex-wrap: wrap; gap: 6px; }

        /* Interests */
        .about-interests-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .about-interest-card {
          display: flex;
          flex-direction: column;
          gap: 6px;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 16px 18px;
          transition: border-color var(--t-fast) var(--ease),
                      background var(--t-fast) var(--ease);
        }
        .about-interest-card:hover {
          border-color: var(--accent-mid);
          background: var(--accent-soft);
        }
        .about-interest-code {
          font-size: 0.65rem;
          color: var(--accent);
          letter-spacing: 0.1em;
        }
        .about-interest-label {
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text);
        }

        /* Currently */
        .about-currently-content { display: flex; flex-direction: column; gap: 16px; }
        .about-currently-list { display: flex; flex-direction: column; gap: 10px; }
        .about-currently-item {
          display: flex;
          align-items: baseline;
          gap: 10px;
          font-size: 0.88rem;
          color: var(--text-muted);
          letter-spacing: 0.02em;
        }

        @media (max-width: 768px) {
          .about-block-content { grid-template-columns: 1fr; gap: 24px; }
          .about-skills-grid { grid-template-columns: 1fr; gap: 20px; }
          .about-interests-grid { grid-template-columns: repeat(2, 1fr); }
          .about-edu-head { flex-direction: column; }
          .about-edu-gpa { align-items: flex-start; }
        }
        @media (max-width: 480px) {
          .about-interests-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </PageTransition>
  )
}


