import { useState, useRef, useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../components/PageTransition'

gsap.registerPlugin(ScrollTrigger)

const ALL_PROJECTS = [
  {
    id: '01',
    title: 'AI Food Calorie & Macronutrient Estimator',
    desc: 'End-to-end AI pipeline for detecting food items in images and estimating nutritional content. Combines YOLO for detection, ResNet-18 for classification, and a custom regression head for calorie/macro prediction. Deployed as a Streamlit web app.',
    tags: ['Python', 'PyTorch', 'YOLO', 'ResNet-18', 'Streamlit', 'Food-101'],
    domain: 'AI × Vision',
    year: '2025',
    status: 'completed',
    github: 'https://github.com/chandraprakxsh/Food_Calorie_Estimator',
  },
  {
    id: '02',
    title: 'Fashion Labs: AI Outfit Recommender',
    desc: 'AI-powered fashion outfit recommendation system utilizing deep learning vision embeddings (Centroid similarity) to generate cohesive outfits based on user preferences. Features FastAPI backend, slot alternatives, rules, and a React closet manager.',
    tags: ['Python', 'FastAPI', 'React', 'PyTorch', 'scikit-learn', 'NumPy'],
    domain: 'Deep Learning × Fashion',
    year: '2026',
    status: 'completed',
    github: 'https://github.com/chandraprakxsh/Fashion_Labs',
  },
  {
    id: '03',
    title: 'DeepFake Detection System',
    desc: 'Deep learning pipeline for detecting deepfakes in digital media. Leverages advanced computer vision models to identify facial manipulation, artifacts, and temporal inconsistencies in video sequences.',
    tags: ['Python', 'PyTorch', 'Computer Vision', 'Deep Learning', 'CNN'],
    domain: 'Deep Learning × Security',
    year: '2025',
    status: 'completed',
    github: 'https://github.com/chandraprakxsh/DeepFakeDetection',
  },
  {
    id: '04',
    title: 'Porsche Landing Page',
    desc: 'A premium, highly interactive marketing landing page for Porsche. Built with clean HTML, advanced styling, and custom scroll interactions to deliver a visually stunning, responsive, and luxury-tier aesthetic.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Aesthetics'],
    domain: 'Web × Design',
    year: '2026',
    status: 'completed',
    github: 'https://github.com/chandraprakxsh/Porsche-Landing-Page',
  },
  {
    id: '05',
    title: 'Interactive Portfolio Website',
    desc: 'This portfolio, built with React, GSAP, and Framer Motion, features a custom cursor, terminal-style hero, typewriter animations, scroll-triggered reveals, and a warm editorial aesthetic.',
    tags: ['React', 'GSAP', 'Framer Motion', 'CSS'],
    domain: 'Web × Design',
    year: '2026',
    status: 'wip',
    github: 'https://github.com/chandraprakxsh/Chandra-Prakash',
  },
]

const FILTERS = ['all', 'ai/ml', 'web', 'deep learning']

function domainToFilter(domain) {
  const d = domain.toLowerCase()
  if (d.includes('vision') || d.includes('ml') || d.includes('ai')) return 'ai/ml'
  if (d.includes('deep'))   return 'deep learning'
  if (d.includes('web') || d.includes('design')) return 'web'
  return 'all'
}

function StatusTag({ status }) {
  const label = status === 'wip' ? '[ wip ]' : `[ ${status} ]`
  const cls   = status === 'completed' ? 'completed' : 'active'
  return (
    <span className={`status-tag ${cls}`}>
      {status !== 'completed' && <span className="status-dot" />}
      {label}
    </span>
  )
}

export default function Work() {
  const [filter, setFilter]     = useState('all')
  const [preview, setPreview]   = useState(null)
  const rowsRef = useRef([])

  const filtered = filter === 'all'
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter(p => domainToFilter(p.domain) === filter)

  useEffect(() => {
    const ctx = gsap.context(() => {
      rowsRef.current.forEach((el, i) => {
        if (!el) return
        gsap.from(el, {
          x: -20,
          opacity: 0,
          duration: 0.5,
          delay: i * 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none none' },
        })
      })
    })
    return () => ctx.revert()
  }, [filter])

  return (
    <PageTransition>
      <section className="section">
        <div className="container">
          {/* Header */}
          <div className="work-header">
            <div className="section-label"><span>// projects</span></div>
            <h1 className="work-title">
              selected work<span className="work-cursor font-code">_</span>
            </h1>
            <p className="work-subtitle">
              a collection of ai, machine learning, and web projects.
            </p>
          </div>

          {/* Filters */}
          <div className="work-filters" role="tablist" aria-label="Project filters">
            {FILTERS.map(f => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => { setFilter(f); setPreview(null) }}
                className={`work-filter font-code ${filter === f ? 'work-filter--active' : ''}`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Table + Preview Panel */}
          <div className="work-layout">
            <div className="work-table" role="table" aria-label="Projects list">
              {/* Table header */}
              <div className="work-table-header font-code" role="row">
                <span role="columnheader">#</span>
                <span role="columnheader">project</span>
                <span role="columnheader" className="hide-sm">domain</span>
                <span role="columnheader" className="hide-sm">year</span>
                <span role="columnheader">status</span>
              </div>

              {/* Rows */}
              {filtered.map((project, i) => (
                <div
                  key={project.id}
                  role="row"
                  className={`work-row ${preview?.id === project.id ? 'work-row--active' : ''}`}
                  ref={el => { rowsRef.current[i] = el }}
                  onClick={() => setPreview(prev => prev?.id === project.id ? null : project)}
                  onKeyDown={e => e.key === 'Enter' && setPreview(prev => prev?.id === project.id ? null : project)}
                  tabIndex={0}
                  aria-expanded={preview?.id === project.id}
                >
                  <span className="work-row-id font-code">{project.id}</span>
                  <span className="work-row-title">{project.title}</span>
                  <span className="work-row-domain font-code hide-sm">{project.domain}</span>
                  <span className="work-row-year  font-code hide-sm">{project.year}</span>
                  <StatusTag status={project.status} />
                </div>
              ))}

              {filtered.length === 0 && (
                <p className="work-empty font-code">// no projects in this category yet</p>
              )}
            </div>

            {/* Side Preview Panel */}
            {preview && (
              <aside className="work-preview" aria-label="Project details">
                <div className="work-preview-inner">
                  <div className="work-preview-head">
                    <span className="work-preview-id font-code">#{preview.id}</span>
                    <StatusTag status={preview.status} />
                  </div>
                  <h2 className="work-preview-title">{preview.title}</h2>
                  <p className="work-preview-desc">{preview.desc}</p>
                  <div className="work-preview-meta font-code">
                    <span>{preview.domain}</span>
                    <span>·</span>
                    <span>{preview.year}</span>
                  </div>
                  <div className="work-preview-tags">
                    {preview.tags.map(t => <span key={t} className="chip">{t}</span>)}
                  </div>
                  {preview.github && (
                    <a
                      href={preview.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-preview-gh btn-ghost"
                    >
                      view on github <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {!preview.github && (
                    <span className="work-preview-private font-code">// source private or wip</span>
                  )}
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .work-header { margin-bottom: 48px; }
        .work-title {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--text);
          margin-bottom: 12px;
        }
        .work-cursor {
          color: var(--accent);
          animation: blink 1s step-end infinite;
        }
        .work-subtitle {
          font-size: 1rem;
          color: var(--text-muted);
        }
        .work-filters {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          margin-bottom: 32px;
        }
        .work-filter {
          font-size: 0.75rem;
          letter-spacing: 0.04em;
          color: var(--text-muted);
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 5px;
          padding: 6px 14px;
          transition: all var(--t-fast) var(--ease);
        }
        .work-filter:hover { color: var(--text); border-color: var(--text-muted); }
        .work-filter--active {
          color: var(--accent);
          border-color: var(--accent-mid);
          background: var(--accent-soft);
        }
        .work-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0;
          transition: grid-template-columns var(--t-mid) var(--ease);
        }
        .work-layout:has(.work-preview) {
          grid-template-columns: 1fr 360px;
          gap: 32px;
        }
        .work-table-header {
          display: grid;
          grid-template-columns: 48px 1fr 160px 72px 130px;
          gap: 16px;
          align-items: center;
          padding: 10px 16px;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--text-faint);
          border-bottom: 1px solid var(--border);
          text-transform: uppercase;
        }
        .work-row {
          display: grid;
          grid-template-columns: 48px 1fr 160px 72px 130px;
          gap: 16px;
          align-items: center;
          padding: 18px 16px;
          border-bottom: 1px solid var(--border-light);
          transition: background var(--t-fast) var(--ease),
                      border-color var(--t-fast) var(--ease);
          border-left: 2px solid transparent;
          border-radius: 0 4px 4px 0;
        }
        .work-row:hover {
          background: var(--bg-card);
          border-left-color: var(--border);
        }
        .work-row--active {
          background: var(--accent-soft) !important;
          border-left-color: var(--accent) !important;
        }
        .work-row-id {
          font-size: 0.72rem;
          color: var(--text-faint);
          letter-spacing: 0.06em;
        }
        .work-row-title {
          font-family: var(--font-heading);
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--text);
          line-height: 1.3;
        }
        .work-row-domain {
          font-size: 0.72rem;
          color: var(--text-faint);
          letter-spacing: 0.04em;
        }
        .work-row-year {
          font-size: 0.72rem;
          color: var(--text-faint);
        }
        .work-empty {
          text-align: center;
          color: var(--text-faint);
          font-size: 0.82rem;
          padding: 48px 0;
        }

        /* Preview panel */
        .work-preview {
          position: sticky;
          top: 100px;
          height: fit-content;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          animation: slideIn 0.25s var(--ease);
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .work-preview-inner {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 24px;
        }
        .work-preview-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .work-preview-id { font-size: 0.7rem; color: var(--text-faint); letter-spacing: 0.08em; }
        .work-preview-title { font-size: 1.1rem; font-weight: 600; color: var(--text); line-height: 1.3; }
        .work-preview-desc { font-size: 0.85rem; color: var(--text-muted); line-height: 1.65; }
        .work-preview-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.7rem;
          color: var(--text-faint);
          letter-spacing: 0.04em;
        }
        .work-preview-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .work-preview-gh {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 4px;
          font-size: 0.75rem;
        }
        .work-preview-private {
          font-size: 0.72rem;
          color: var(--text-faint);
          margin-top: 4px;
        }
        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-code);
          font-size: 0.78rem;
          letter-spacing: 0.03em;
          color: var(--text-muted);
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 8px 16px;
          transition: color var(--t-fast) var(--ease),
                      border-color var(--t-fast) var(--ease),
                      background var(--t-fast) var(--ease);
        }
        .btn-ghost:hover {
          color: var(--accent);
          border-color: var(--accent-mid);
          background: var(--accent-soft);
        }
        .hide-sm { display: block; }

        @media (max-width: 900px) {
          .work-layout:has(.work-preview) {
            grid-template-columns: 1fr;
          }
          .work-preview { position: static; }
          .work-table-header,
          .work-row {
            grid-template-columns: 40px 1fr 110px;
          }
          .hide-sm { display: none; }
        }
        @media (max-width: 600px) {
          .work-table-header,
          .work-row { grid-template-columns: 36px 1fr auto; }
        }
      `}</style>
    </PageTransition>
  )
}
