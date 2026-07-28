import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'

function FooterLogo() {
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

  const handleMouseEnter = () => {
    startRoll('chandra prakash', 400)
  }

  const handleMouseLeave = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    startRoll('cp', 300)
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <span
      className="footer-logo-interactive font-code"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="logo-bracket">[</span>
      <span className="logo-text" style={{ width: `${targetLength}ch` }}>{text}</span>
      <span className="logo-bracket">]</span>
    </span>
  )
}

function PsyduckClicker() {
  const navigate = useNavigate()
  const [clicks, setClicks] = useState(0)
  const [bouncing, setBouncing] = useState(false)
  const resetTimerRef = useRef(null)

  const progression = {
    1: "psy...",
    2: "psy-aye?",
    3: "psy psy",
    4: "????",
    5: "WARNING: confusion rising",
    6: "psy psy?!",
    7: "PSYDUCK!!"
  }

  const handleClick = () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)

    const next = clicks + 1
    if (next >= 7) {
      setClicks(7)
      setTimeout(() => {
        navigate('/konga')
        setClicks(0)
      }, 300)
    } else {
      setClicks(next)
      resetTimerRef.current = setTimeout(() => {
        setClicks(0)
      }, 3500)
    }

    setBouncing(true)
    setTimeout(() => setBouncing(false), 200)
  }

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    }
  }, [])

  return (
    <button
      onClick={handleClick}
      className={`psyduck-clicker-btn ${bouncing ? 'bounce' : ''}`}
      aria-label="Click Psyduck 7 times for a surprise"
      title="Click me 7 times!"
    >
      <img src="/psyduck.gif" alt="Psyduck" className="psyduck-clicker-img" />
      {clicks > 0 && (
        <span className="psyduck-clicks-badge font-code">
          {progression[clicks]}
        </span>
      )}
    </button>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  const toggleTheme = () => {
    document.documentElement.classList.add('theme-transitioning')
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)
    localStorage.setItem('theme', nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning')
    }, 550)
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-left">
            <div className="footer-left-row">
              <FooterLogo />
              <PsyduckClicker />
            </div>
            <p className="footer-tagline font-code">
              // built with curiosity & caffeine
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {[['/', 'home'], ['/work', 'work'], ['/about', 'about'], ['/contact', 'contact']].map(([path, label]) => (
              <Link key={path} to={path} className="footer-link font-code">
                {label}
              </Link>
            ))}
          </nav>

          <div className="footer-social">
            <a
              href="https://github.com/chandraprakxsh"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link font-code"
              aria-label="GitHub"
            >
              [ gh ]
            </a>
            <a
              href="https://www.linkedin.com/in/chandra-prakash-45313b241/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link font-code"
              aria-label="LinkedIn"
            >
              [ li ]
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="font-code footer-copy">
            © {year} chandra prakash. all rights reserved
          </span>
          <button onClick={toggleTheme} className="theme-toggle font-code" aria-label="Toggle theme">
            [ theme: {theme} ]
          </button>
          <span className="font-code footer-copy">
            hyderabad, india
          </span>
        </div>
      </div>

      <style>{`
        .footer {
          border-top: 1px solid var(--border);
          background: var(--bg-card);
          padding: 48px 0 32px;
          margin-top: 0;
        }
        .footer-inner {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
          padding-bottom: 32px;
          border-bottom: 1px solid var(--border);
          margin-bottom: 24px;
        }
        .footer-left {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .footer-left-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .psyduck-clicker-btn {
          position: relative;
          top: -8px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          background: transparent;
          border: none;
          outline: none;
          transition: transform 0.2s var(--ease-spring), filter 0.2s var(--ease);
          animation: psyduck-float 3s ease-in-out infinite;
        }
        .psyduck-clicker-btn:hover {
          transform: scale(1.15);
          filter: drop-shadow(0 0 8px var(--accent-mid));
        }
        .psyduck-clicker-btn.bounce {
          transform: scale(0.9) rotate(-8deg);
          animation: none;
        }
        .psyduck-clicker-img {
          width: 68px;
          height: 68px;
          object-fit: contain;
        }
        .psyduck-clicks-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--accent);
          color: var(--white);
          font-size: 0.6rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 4px;
          box-shadow: var(--shadow-sm);
          pointer-events: none;
          white-space: nowrap;
          animation: pop-in 0.2s var(--ease-spring);
          z-index: 10;
        }
        @keyframes psyduck-float {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-4px) rotate(3deg); }
        }
        @keyframes pop-in {
          from { transform: translateX(-50%) scale(0); opacity: 0; }
          to { transform: translateX(-50%) scale(1); opacity: 1; }
        }
        .footer-logo-interactive {
          display: inline-flex;
          align-items: center;
          font-size: 1.45rem;
          font-weight: 500;
          line-height: 1;
          color: var(--text);
          user-select: none;
          transition: color var(--t-fast) var(--ease);
        }
        .footer-logo-interactive:hover {
          color: var(--accent);
        }
        .logo-bracket {
          color: var(--accent);
          display: inline-block;
          line-height: 1;
          transition: transform 0.3s var(--ease-spring);
        }
        .footer-logo-interactive:hover .logo-bracket:first-child {
          transform: translateX(-3px);
        }
        .footer-logo-interactive:hover .logo-bracket:last-child {
          transform: translateX(3px);
        }
        .logo-text {
          box-sizing: content-box;
          padding: 0 4px;
          display: inline-block;
          text-align: left;
          font-family: var(--font-code);
          font-weight: 500;
          line-height: 1;
          transition: width var(--t-mid) var(--ease);
          overflow: hidden;
          white-space: nowrap;
          vertical-align: bottom;
        }
        .footer-tagline {
          font-size: 0.72rem;
          color: var(--text-faint);
          letter-spacing: 0.02em;
        }
        .footer-nav {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .footer-link {
          font-size: 0.78rem;
          color: var(--text-muted);
          transition: color var(--t-fast) var(--ease);
        }
        .footer-link:hover { color: var(--accent); }
        .footer-social {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .footer-social-link {
          font-size: 0.78rem;
          color: var(--text-muted);
          border: 1px solid transparent;
          border-radius: 4px;
          padding: 3px 8px;
          transition: color var(--t-fast) var(--ease),
                      border-color var(--t-fast) var(--ease),
                      background var(--t-fast) var(--ease);
        }
        .footer-social-link:hover {
          color: var(--accent);
          border-color: var(--accent-mid);
          background: var(--accent-soft);
        }
        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }
        .footer-copy {
          font-size: 0.7rem;
          color: var(--text-faint);
          letter-spacing: 0.04em;
        }
        .theme-toggle {
          font-size: 0.7rem;
          color: var(--text-faint);
          letter-spacing: 0.04em;
          transition: color var(--t-fast) var(--ease), transform var(--t-fast) var(--ease-spring);
        }
        .theme-toggle:hover {
          color: var(--accent);
          transform: scale(1.03);
        }
        @media (max-width: 600px) {
          .footer-inner { flex-direction: column; gap: 24px; }
          .footer-nav, .footer-social { flex-direction: row; flex-wrap: wrap; gap: 12px; }
        }
      `}</style>
    </footer>
  )
}
