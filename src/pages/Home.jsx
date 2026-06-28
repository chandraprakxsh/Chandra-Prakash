import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../components/PageTransition'
import ScrollingStarsfield from '../components/ScrollingStarsfield'
import ScrollIcon from '../framer/ScrollIcon'
import StickerDrag from '../framer/StickerDrag'
import ArcText from '../framer/ArcText'
import RollingCardContainer from '../framer/RollingCardContainer'
import BadHandwriting from '../framer/BadHandwriting'
import AnimationLoader from '../framer/AnimationLoader'

gsap.registerPlugin(ScrollTrigger)

/* ─── Data ───────────────────────────────────────── */
const POSTCARD_LINES = [
  { key: 'NAME', val: 'chandra prakash' },
  { key: 'ROLE', val: 'ai × ml × web' },
  { key: 'LOC', val: 'hyderabad, india' },
  { key: 'GPA', val: '9.22 / 10.0' },
  { key: 'STATUS', val: 'open to opportunities', accent: true },
]

const FEATURED_PROJECTS = [
  {
    id: '01',
    title: 'AI Food Calorie Estimator',
    desc: 'Deep learning pipeline for estimating calories & macronutrients from food images using YOLO + ResNet-18.',
    tags: ['PyTorch', 'YOLO', 'ResNet-18', 'Streamlit'],
    domain: 'AI × Vision',
    year: '2025',
    status: 'completed',
    link: '/work',
  },
  {
    id: '02',
    title: 'ResNet-18 Food Classifier',
    desc: 'Image classification and calorie regression model trained on Food-101 dataset with epoch-wise monitoring.',
    tags: ['PyTorch', 'ResNet-18', 'Deep Learning'],
    domain: 'Deep Learning',
    year: '2025',
    status: 'completed',
    link: '/work',
  },
  {
    id: '03',
    title: 'Recommendation Engine',
    desc: 'Personalized recommendation system with similarity-based filtering and an interactive UI. Currently in development.',
    tags: ['Python', 'ML', 'Algorithms'],
    domain: 'ML × Systems',
    year: '2026',
    status: 'wip',
    link: '/work',
  },
]

const TICKER_ITEMS = [
  'Python', 'PyTorch', 'YOLO', 'ResNet-18', 'React', 'GSAP',
  'Computer Vision', 'Deep Learning', 'JavaScript', 'Streamlit',
  'Machine Learning', 'HTML/CSS', 'Node.js', 'Git',
]

/* ─── Theme observer hook ────────────────────────── */
function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light')

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light'
      setTheme(currentTheme)
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  return theme
}

/* ─── Typewriter hook ────────────────────────────── */
function useTypewriter(lines, delay = 60) {
  const [rendered, setRendered] = useState([])
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    if (lineIdx >= lines.length) return
    const line = lines[lineIdx]
    const full = line.key ? `${line.key}:  ${line.val}` : line.val

    if (charIdx < full.length) {
      const t = setTimeout(() => setCharIdx(c => c + 1), delay)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setRendered(r => [...r, line])
        setLineIdx(i => i + 1)
        setCharIdx(0)
      }, delay * 2)
      return () => clearTimeout(t)
    }
  }, [lineIdx, charIdx, lines, delay])

  const currentLine = lineIdx < lines.length ? lines[lineIdx] : null
  const fullCurrentText = currentLine
    ? (currentLine.key ? `${currentLine.key}:  ${currentLine.val}` : currentLine.val)
    : ''

  return { rendered, currentLine, typedText: fullCurrentText.slice(0, charIdx) }
}

/* ─── Status Badge ───────────────────────────────── */
function StatusTag({ status }) {
  const map = { completed: 'completed', wip: 'active', active: 'active' }
  const label = status === 'wip' ? '[ wip ]' : `[ ${status} ]`
  return (
    <span className={`status-tag ${map[status] || ''}`}>
      {status !== 'completed' && <span className="status-dot" />}
      {label}
    </span>
  )
}

/* ─── Project Card ───────────────────────────────── */
function ProjectCard({ project }) {
  return (
    <Link to={project.link} className="project-card" aria-label={`View ${project.title}`}>
      <div className="project-card-head">
        <span className="project-card-id font-code">#{project.id}</span>
        <StatusTag status={project.status} />
      </div>
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-desc">{project.desc}</p>
      <div className="project-card-tags">
        {project.tags.map(t => <span key={t} className="chip">{t}</span>)}
      </div>
      <div className="project-card-footer">
        <span className="font-code project-card-domain">{project.domain}</span>
        <span className="project-card-arrow">
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

/* ─── Tagline Interactive Word Rotator ──────────────── */
function TaglineWord() {
  const words = ['design', 'creativity', 'technology', 'engineering', 'curiosity', 'storytelling']
  const wordIndexRef = useRef(0)
  const [text, setText] = useState(words[0])
  const intervalRef = useRef(null)
  const cycleTimeoutRef = useRef(null)
  const isMountedRef = useRef(true)
  const isHoveredRef = useRef(false)

  const chars = '▲▼◀▶✕➕➖✖️◯⚙️█▓▒░'

  const startRoll = (target, duration = 600) => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (!isMountedRef.current) return

    const steps = 12
    const stepTime = duration / steps
    let currentStep = 0

    intervalRef.current = setInterval(() => {
      if (!isMountedRef.current) {
        clearInterval(intervalRef.current)
        return
      }
      currentStep++
      if (currentStep >= steps) {
        clearInterval(intervalRef.current)
        setText(target)
      } else {
        const scrambled = target.split('').map((char, index) => {
          if (char === ' ') return ' '
          if (index < (currentStep / steps) * target.length) {
            return char
          }
          return chars[Math.floor(Math.random() * chars.length)]
        }).join('')
        setText(scrambled)
      }
    }, stepTime)
  }

  const runCycle = () => {
    if (cycleTimeoutRef.current) clearTimeout(cycleTimeoutRef.current)
    const delay = isHoveredRef.current ? 1600 : 5000

    cycleTimeoutRef.current = setTimeout(() => {
      if (!isMountedRef.current) return
      wordIndexRef.current = (wordIndexRef.current + 1) % words.length
      startRoll(words[wordIndexRef.current], 400)
      runCycle()
    }, delay)
  }

  useEffect(() => {
    isMountedRef.current = true
    runCycle()

    return () => {
      isMountedRef.current = false
      if (cycleTimeoutRef.current) clearTimeout(cycleTimeoutRef.current)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleMouseEnter = () => {
    isHoveredRef.current = true
    if (cycleTimeoutRef.current) clearTimeout(cycleTimeoutRef.current)

    // Cycle immediately on enter
    wordIndexRef.current = (wordIndexRef.current + 1) % words.length
    startRoll(words[wordIndexRef.current], 400)

    // Start fast cycling while hovered
    runCycle()
  }

  const handleMouseLeave = () => {
    isHoveredRef.current = false
    if (cycleTimeoutRef.current) clearTimeout(cycleTimeoutRef.current)

    // Start slow cycling again
    runCycle()
  }

  return (
    <span
      className="tagline-interactive-word"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {text}
    </span>
  )
}

/* ─── Skills Ticker ──────────────────────────────── */
function SkillsTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div className="ticker-wrapper" aria-hidden="true">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">{item}</span>
        ))}
      </div>
    </div>
  )
}

/* ─── Preloader Logo Text Expansion ─────────────── */
function PreloaderLogo() {
  const [text, setText] = useState('cp')
  const [targetLength, setTargetLength] = useState(2)
  const intervalRef = useRef(null)

  const chars = '▲▼◀▶✕➕➖✖️◯⚙️█▓▒░'

  const startRoll = (target, duration = 600) => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setTargetLength(target.length)

    const steps = 12
    const stepTime = duration / steps
    let currentStep = 0

    intervalRef.current = setInterval(() => {
      currentStep++
      if (currentStep >= steps) {
        clearInterval(intervalRef.current)
        setText(target)
      } else {
        const scrambled = target.split('').map((char, index) => {
          if (char === ' ') return ' '
          if (index < (currentStep / steps) * target.length) {
            return char
          }
          return chars[Math.floor(Math.random() * chars.length)]
        }).join('')
        setText(scrambled)
      }
    }, stepTime)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      startRoll('chandra prakash', 400)
    }, 150)
    return () => {
      clearTimeout(timer)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <div className="preloader-logo-wrap">
      <span className="preloader-logo-bracket">[</span>
      <span className="preloader-logo-text" style={{ width: `${targetLength}ch` }}>
        {text}
      </span>
      <span className="preloader-logo-bracket">]</span>
    </div>
  )
}

/* ─── Home Page ──────────────────────────────────── */
export default function Home() {
  const sectionsRef = useRef([])
  const navigate = useNavigate()
  const [isMobile, setIsMobile] = useState(false)
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200)

  const [loading, setLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('hasLoadedBefore')
    }
    return true
  })
  const [mountStickers, setMountStickers] = useState(!loading)
  const [progress, setProgress] = useState(0)
  const [preloaderReady, setPreloaderReady] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        setPreloaderReady(true)
      }, 100)
      return () => clearTimeout(timer)
    } else {
      setPreloaderReady(true)
    }
  }, [loading])

  useEffect(() => {
    if (loading) {
      const startTime = performance.now()
      const duration = 3000
      let rafId

      const updateProgress = (now) => {
        const elapsed = now - startTime
        const current = Math.min(100, Math.floor((elapsed / duration) * 100))
        setProgress(current)
        if (current < 100) {
          rafId = requestAnimationFrame(updateProgress)
        }
      }
      rafId = requestAnimationFrame(updateProgress)
      return () => cancelAnimationFrame(rafId)
    }
  }, [loading])

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
      setScreenWidth(window.innerWidth)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const theme = useTheme()
  const starsBgColor = theme === 'dark' ? '#1f1f1f' : '#F5EFE6'

  /* Scroll-triggered fade-up */
  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionsRef.current.forEach(el => {
        if (!el) return
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.7,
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

  const addSection = (el) => {
    if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el)
  }

  return (
    <PageTransition>
      {loading && (
        <AnimationLoader
          background="var(--bg)"
          textColor="var(--accent)"
          counterDuration={3}
          style={{
            position: "fixed",
            inset: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 99999,
            backgroundColor: isExiting ? "transparent" : "var(--bg)"
          }}
          onComplete={() => {
            setIsExiting(true)
            sessionStorage.setItem('hasLoadedBefore', 'true')
            setMountStickers(true)
            setTimeout(() => {
              setLoading(false)
            }, 1000)
          }}
          logoComponent={<PreloaderLogo />}
        />
      )}

      <div style={{ opacity: preloaderReady ? 1 : 0, transition: 'opacity 0.25s ease' }}>
        {/* ── HERO ─────────────────────────────────── */}
        <section className="hero section" style={{ position: 'relative', overflow: 'hidden' }}>
          <div
            className="hero-stars-bg"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              zIndex: 1,
              pointerEvents: 'none'
            }}
          >
            <ScrollingStarsfield
              bgColor={starsBgColor}
              starColor="#fb4c6b"
              starCount={500}
              baseSpeed={0.09}
              starSize={1.4}
              twinkle={0.40}
              baseTrail={0.0}
            />
          </div>
          <div className="container hero-inner" style={{ position: 'relative', zIndex: 2 }}>
            {/* Left: Postcard */}
            <div className="hero-terminal-wrap">
              <div className="postcard-container">
                <div className="postcard">
                  {/* Left Side: Handwriting message */}
                  <div className="postcard-message" style={{ display: 'block' }}>
                    <BadHandwriting
                      text={`Hey, I'm Chandra Prakash.

I like building things that sit somewhere between AI, design, and curiosity. Most days you'll find me training models, designing interfaces, or spending way too much time perfecting tiny interactions nobody asked for.

Have fun exploring my little corner of the internet ;)`}
                      fontSize={isMobile ? 16.5 : 20.5}
                      color="var(--text)"
                      lineHeight={1.4}
                      seed={22}
                    />
                  </div>

                  {/* Vertical line divider */}
                  <div className="postcard-divider" />

                  {/* Right Side: Stamp & Photo Placeholder */}
                  <div className="postcard-address-side">
                    <div className="postcard-profile-photo-wrapper">
                      <div className="postcard-photo-frame">
                        <img
                          src="/profile.jpg"
                          alt="Chandra Prakash"
                          className="postcard-profile-photo"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Draggable Stickers */}
                <div className={`postcard-stickers-wrap ${mountStickers ? 'visible' : ''}`} aria-hidden="true">
                  {mountStickers && (
                    <>
                      <div className="postcard-sticker sticker-coffee">
                        <StickerDrag image="/coffee.png" sheenMode="holo" />
                      </div>
                      {screenWidth > 480 && (
                        <div className="postcard-sticker sticker-sticky-note">
                          <StickerDrag image="/sticky_note.png" sheenMode="holo" />
                        </div>
                      )}
                      <div className="postcard-sticker sticker-pizza">
                        <StickerDrag image="/pizza.png" sheenMode="holo" />
                      </div>
                      <div className="postcard-sticker sticker-name-tag">
                        <StickerDrag image="/name_tag.png" sheenMode="holo" />
                      </div>
                      <div className="postcard-sticker sticker-cat">
                        <StickerDrag image="/cat.png" sheenMode="holo" />
                      </div>
                      {screenWidth > 480 && (
                        <div className="postcard-sticker sticker-diet-coke">
                          <StickerDrag image="/diet_coke.png" sheenMode="holo" />
                        </div>
                      )}
                      {screenWidth > 480 && (
                        <div className="postcard-sticker sticker-polaroid">
                          <StickerDrag image="/polaroid_camera.png" sheenMode="holo" />
                        </div>
                      )}
                      <div className="postcard-sticker sticker-duck">
                        <StickerDrag image="/duck.png" sheenMode="holo" />
                      </div>
                      <div className="postcard-sticker sticker-rocket">
                        <StickerDrag image="/rocket.png" sheenMode="holo" />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Intro text */}
            <div className="hero-text">
              <h1 className="hero-heading">
                Where AI,<br />
                <TaglineWord />,<br />
                and interactive experiences meet.
              </h1>

              <div className="hero-actions">
                <Link to="/work" className="btn-primary">
                  view my work
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <Link to="/about" className="btn-ghost">
                  about me
                </Link>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="scroll-indicator font-code" aria-hidden="true">
            <ScrollIcon
              iconColor="var(--text-muted)"
              borderColor="var(--border)"
              backgroundColor="transparent"
              borderWidth={1.5}
              borderRadius={15}
              mouseWidth={20}
              mouseHeight={34}
              dotSize={4}
              animationSpeed={1.5}
              pauseDuration={0.4}
            />
            <span style={{ marginTop: '8px' }}>scroll</span>
          </div>
        </section>

        {/* ── SKILLS ARC BANNER ────────────────────── */}
        <div ref={addSection} className="skills-arc-container">
          <ArcText
            text="PYTHON · PYTORCH · YOLO · REACT · GSAP · COMPUTER VISION · DEEP LEARNING · JAVASCRIPT · MACHINE LEARNING · STREAMLIT · NODE.JS · GIT"
            preset="wave_single"
            typography={{
              font: {
                fontFamily: "Space Grotesk, sans-serif",
                fontWeight: "900",
              },
              fill: "var(--accent)",
              textTransform: "uppercase"
            }}
            animation={{
              enabled: true,
              dir: "forward",
              duration: 25
            }}
            style={{
              bgShow: false
            }}
          />
        </div>


        {/* ── SELECTED WORK ────────────────────────── */}
        <section className="section selected-work-section" ref={addSection}>
          <div className="container selected-work-inner">
            {/* Left Column: Description info */}
            <div className="selected-work-info">
              <div className="section-label" style={{ marginBottom: '24px' }}>
                <span>selected work_</span>
              </div>
              <h2 className="selected-work-heading">
                Selected<br />Projects &amp;<br />Experiments
              </h2>
              <p className="selected-work-body">
                A curated collection of projects exploring deep learning, computer vision, and interactive web experiences.
                Each card represents a journey of solving real-world challenges through code, neural architectures, and custom visual design.
              </p>
              <p className="selected-work-subbody">
                Click on the active card to view codebases, training logs, and detailed implementation walkthroughs.
              </p>
              <div className="selected-work-cta-wrap">
                <Link to="/work" className="btn-primary">
                  view all projects
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: Rolling Card Container */}
            <div className="selected-work-rolling-container">
              <RollingCardContainer
                variant={isMobile ? "Mobile - State 1" : " Desktop - State 1"}
                onCardClick={(index) => {
                  navigate('/work')
                }}
              />
            </div>
          </div>
        </section>

        {/* ── ABOUT TEASER ─────────────────────────── */}
        <section className="about-teaser section" ref={addSection}>
          <div className="container about-teaser-inner">
            <div className="about-teaser-text">
              <div className="section-label"><span>// who i am</span></div>
              <h2 className="about-teaser-heading">
                a curious mind at the<br />intersection of ai &amp; design
              </h2>
              <p className="about-teaser-body">
                i'm chandra — an ai/ml student who loves turning complex systems into
                elegant experiences. from training neural networks to building pixel-perfect
                interfaces, i care about the full stack.
              </p>
              <Link to="/about" className="btn-primary" style={{ marginTop: '24px', display: 'inline-flex' }}>
                read more
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="about-teaser-stats">
              {[
                { val: '9.22', label: 'CGPA / 10.0' },
                { val: '2+', label: 'AI Projects' },
                { val: '2026', label: 'Graduating' },
              ].map(({ val, label }) => (
                <div key={label} className="stat-card">
                  <span className="stat-val">{val}</span>
                  <span className="stat-label font-code">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <style>{`
        /* ─── Hero ─── */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 100px !important;
          padding-bottom: 80px !important;
          overflow: hidden;
        }

        .hero-inner {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
          width: 100%;
        }
        .hero-terminal-wrap { width: 100%; }
        .terminal-line { margin: 2px 0; font-size: 0.83rem; }

        /* ─── Postcard Photo Frame ─── */
        .postcard-address-side {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          height: 100%;
          padding: 0;
        }
        .postcard-profile-photo-wrapper {
          margin: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }
        .postcard {
          transform: rotate(-1.5deg);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
          transition: box-shadow 0.4s var(--ease), background-color var(--t-mid) var(--ease), border-color var(--t-mid) var(--ease), color var(--t-mid) var(--ease) !important;
        }
        .postcard:hover,
        .postcard-container:hover .postcard {
          transform: rotate(-1.5deg) !important;
        }

        .postcard-message {
          padding-left: 28px;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
        }

        .postcard-photo-frame {
          position: relative;
          width: 100%;
          max-width: 170px;
          aspect-ratio: 3 / 4;
          background: #ffffff;
          padding: 6px;
          border: 1px solid var(--border-light);
          box-shadow: var(--shadow-sm);
          border-radius: 50%;
          overflow: hidden;
          transform: rotate(-3deg);
          transition: transform 0.4s var(--ease-spring), box-shadow 0.4s var(--ease);
        }
        .postcard-container:hover .postcard-photo-frame {
          transform: rotate(0deg) scale(1.05);
          box-shadow: var(--shadow-md);
        }
        .postcard-profile-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          border-radius: 50%;
          background: var(--bg-card);
        }

        /* ─── Postcard Container ─── */
        .postcard-container {
          position: relative;
          width: 100%;
          transition: transform 0.4s var(--ease-spring);
          will-change: transform;
        }
        .postcard-container:hover {
          transform: translateY(-4px);
        }
        .postcard-container:hover .postcard {
          box-shadow: var(--shadow-lg), 0 12px 36px rgba(255, 77, 109, 0.12);
        }
        .hero-label { margin-bottom: 20px; }
        .hero-heading {
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: -0.03em;
          color: var(--text);
          margin-bottom: 20px;
        }
        .hero-accent { color: var(--accent); }
        .hero-body {
          font-size: 1rem;
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 480px;
          margin-bottom: 32px;
        }
        .hero-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        /* ─── Tagline Interactive Word ─── */
        .tagline-interactive-word {
          display: inline-block;
          font-family: var(--font-code);
          font-weight: 700;
          color: var(--accent);
          cursor: pointer;
          user-select: none;
          vertical-align: baseline;
        }

        /* Buttons */
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-code);
          font-size: 0.78rem;
          letter-spacing: 0.03em;
          color: var(--white);
          background: var(--accent);
          border: 1px solid var(--accent);
          border-radius: 6px;
          padding: 10px 20px;
          transition: background var(--t-fast) var(--ease),
                      box-shadow var(--t-fast) var(--ease),
                      transform var(--t-fast) var(--ease-spring);
        }
        .btn-primary:hover {
          background: #e63d5c;
          box-shadow: var(--shadow-accent);
          transform: translateY(-1px);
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
          padding: 10px 20px;
          transition: color var(--t-fast) var(--ease),
                      border-color var(--t-fast) var(--ease),
                      background var(--t-fast) var(--ease);
        }
        .btn-ghost:hover {
          color: var(--accent);
          border-color: var(--accent-mid);
          background: var(--accent-soft);
        }

        /* Scroll indicator */
        .scroll-indicator {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          font-size: 0.65rem;
          letter-spacing: 0.12em;
          color: var(--text-faint);
        }


        /* ─── Projects Grid ─── */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .project-card {
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 24px;
          transition: border-color var(--t-mid) var(--ease),
                      box-shadow var(--t-mid) var(--ease),
                      transform var(--t-mid) var(--ease);
        }
        .project-card:hover {
          border-color: var(--accent-mid);
          box-shadow: var(--shadow-accent);
          transform: translateY(-4px);
        }
        .project-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .project-card-id {
          font-size: 0.7rem;
          color: var(--text-faint);
          letter-spacing: 0.08em;
        }
        .project-card-title {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text);
          line-height: 1.3;
        }
        .project-card-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.65;
          flex: 1;
        }
        .project-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .project-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 4px;
          padding-top: 12px;
          border-top: 1px solid var(--border-light);
        }
        .project-card-domain {
          font-size: 0.7rem;
          color: var(--text-faint);
          letter-spacing: 0.06em;
        }
        .project-card-arrow {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          transition: background var(--t-fast) var(--ease),
                      color var(--t-fast) var(--ease),
                      border-color var(--t-fast) var(--ease);
        }
        .project-card:hover .project-card-arrow {
          background: var(--accent);
          color: var(--white);
          border-color: var(--accent);
        }
        .projects-cta {
          display: flex;
          justify-content: center;
          margin-top: 40px;
        }

        /* ─── About Teaser ─── */
        .about-teaser {
          background: var(--bg-card);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }
        .about-teaser-inner {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 80px;
          align-items: center;
        }
        .about-teaser-heading {
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.025em;
          color: var(--text);
          margin-bottom: 16px;
        }
        .about-teaser-body {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 480px;
        }
        .about-teaser-stats {
          display: flex;
          flex-direction: column;
          gap: 8px;
          min-width: 160px;
        }
        .stat-card {
          display: flex;
          flex-direction: column;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 16px 20px;
          gap: 4px;
        }
        .stat-val {
          font-family: var(--font-heading);
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--accent);
          letter-spacing: -0.03em;
          line-height: 1;
        }
        .stat-label {
          font-size: 0.68rem;
          color: var(--text-faint);
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        /* ─── Responsive ─── */
        @media (max-width: 1024px) {
          .hero-inner { gap: 40px; }
          .projects-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 768px) {
          .hero-inner { grid-template-columns: 1fr; gap: 40px; min-height: auto; }
          .hero-terminal-wrap { order: 2; }
          .hero-text { order: 1; }
          .projects-grid { grid-template-columns: 1fr; }
          .about-teaser-inner { grid-template-columns: 1fr; gap: 40px; }
          .about-teaser-stats { flex-direction: row; }
        }
        @media (max-width: 480px) {
          .about-teaser-stats { flex-direction: column; }
          .hero-heading { font-size: 1.8rem; }
        }

        /* ─── Draggable Stickers Positioning ─── */
        .postcard-stickers-wrap {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 20;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.6s ease-out;
        }
        .postcard-stickers-wrap.visible {
          opacity: 1;
        }

        .postcard-sticker {
          position: absolute;
          z-index: 10;
          pointer-events: auto;
          overflow: visible;
        }
        .sticker-coffee {
          width: 155px;
          height: 155px;
          left: -70px;
          bottom: -70px;
          transform: rotate(-12deg);
        }
        .sticker-sticky-note {
          width: 159px;
          height: 159px;
          left: -100px;
          top: 50px;
          transform: rotate(10deg);
        }
        .sticker-pizza {
          width: 152px;
          height: 152px;
          left: 25%;
          top: -69px;
          transform: rotate(18deg);
        }
        .sticker-name-tag {
          width: 134px;
          height: 134px;
          right: 43px;
          bottom: -12px;
          z-index: 12;
          transform: rotate(-3deg);
        }
        .sticker-cat {
          width: 172px;
          height: 126px;
          left: -60px;
          top: -50px;
          z-index: 11;
          transform: rotate(5deg);
        }
        .sticker-diet-coke {
          width: 113px;
          height: 152px;
          left: 55%;
          top: -86px;
          transform: rotate(-10deg);
        }
        .sticker-polaroid {
          width: 166px;
          height: 166px;
          right: -50px;
          top: -88px;
          transform: rotate(16deg);
        }
        .sticker-duck {
          width: 138px;
          height: 138px;
          left: 30%;
          bottom: -80px;
          transform: rotate(-6deg);
        }
        .sticker-rocket {
          width: 138px;
          height: 138px;
          right: -60px;
          bottom: -70px;
          transform: rotate(-8deg);
        }

        /* Responsive Sticker Overrides */
        @media (max-width: 768px) {
          .sticker-coffee { width: 98px; height: 98px; left: -25px; top: -20px; transform: rotate(-6deg); }
          .sticker-sticky-note { width: 104px; height: 104px; left: -30px; top: 80px; transform: rotate(4deg); }
          .sticker-pizza { width: 98px; height: 98px; left: -25px; bottom: -25px; transform: rotate(12deg); }
          .sticker-name-tag { width: 138px; height: 92px; right: 20px; bottom: -35px; transform: rotate(-3deg); }
          .sticker-cat { width: 109px; height: 80px; left: 60px; top: -25px; transform: rotate(2deg); }
          .sticker-diet-coke { width: 75px; height: 104px; right: -20px; top: -25px; transform: rotate(-8deg); }
          .sticker-polaroid { width: 109px; height: 109px; right: -30px; top: 80px; transform: rotate(-10deg); }
          .sticker-duck { width: 86px; height: 86px; left: 160px; bottom: -35px; transform: rotate(8deg); }
          .sticker-rocket { width: 86px; height: 86px; right: -5px; bottom: -35px; transform: rotate(15deg); }
        }
        @media (max-width: 480px) {
          .sticker-sticky-note,
          .sticker-diet-coke,
          .sticker-polaroid {
            display: none !important;
          }
          .sticker-coffee { width: 75px; height: 75px; left: -15px; top: -15px; transform: rotate(-6deg); }
          .sticker-pizza { width: 75px; height: 75px; left: -15px; bottom: -20px; transform: rotate(12deg); }
          .sticker-name-tag { width: 109px; height: 75px; right: 15px; bottom: -30px; transform: rotate(-3deg); }
          .sticker-cat { width: 86px; height: 63px; left: 45px; top: -20px; transform: rotate(2deg); }
          .sticker-duck { width: 69px; height: 69px; left: 120px; bottom: -30px; transform: rotate(8deg); }
          .sticker-rocket { width: 69px; height: 69px; right: -5px; bottom: -30px; transform: rotate(15deg); }
        }

        /* ─── Skills Arc Container ─── */
        .skills-arc-container {
          position: relative;
          width: 100%;
          height: 220px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: transparent;
          overflow: visible;
          margin-top: -80px;
          margin-bottom: 30px;
          z-index: 5;
          pointer-events: none;
        }

        /* ─── Selected Work Split Layout ─── */
        .selected-work-section {
          overflow: visible;
          position: relative;
        }

        .selected-work-inner {
          display: grid;
          grid-template-columns: 1.2fr 800px;
          gap: 64px;
          align-items: center;
          overflow: visible;
        }

        .selected-work-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .selected-work-heading {
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.03em;
          color: var(--text);
          margin-bottom: 24px;
        }

        .selected-work-body {
          font-size: 1.02rem;
          color: var(--text-muted);
          line-height: 1.75;
          margin-bottom: 16px;
        }

        .selected-work-subbody {
          font-size: 0.88rem;
          color: var(--text-faint);
          line-height: 1.6;
          margin-bottom: 32px;
          font-style: italic;
        }

        .selected-work-cta-wrap {
          display: flex;
        }

        .selected-work-rolling-container {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          width: 100%;
          overflow: visible;
          margin: 0;
        }

        @media (max-width: 1180px) {
          .selected-work-inner {
            grid-template-columns: 1fr;
            gap: 48px;
            text-align: center;
          }
          .selected-work-info {
            align-items: center;
            text-align: center;
            max-width: 650px;
            margin: 0 auto;
          }
          .selected-work-rolling-container {
            justify-content: center;
          }
          .selected-work-heading {
            font-size: 2.4rem;
          }
        }

                /* ─── Preloader Logo ─── */
        .preloader-logo-wrap {
          display: inline-flex;
          align-items: center;
          font-family: var(--font-code);
          font-size: 1.7rem;
          font-weight: 500;
          color: var(--text);
          user-select: none;
        }

        .preloader-logo-bracket {
          color: var(--accent);
          font-weight: 600;
        }

        .preloader-logo-text {
          box-sizing: content-box;
          padding: 0 4px;
          display: inline-block;
          text-align: left;
          font-family: var(--font-code);
          font-weight: 500;
          overflow: hidden;
          white-space: nowrap;
          vertical-align: middle;
          transition: width var(--t-mid) var(--ease);
        }

      `}</style>
    </PageTransition>
  )
}
