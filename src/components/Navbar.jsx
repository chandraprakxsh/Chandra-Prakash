import { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { path: '/', label: 'home' },
  { path: '/work', label: 'work' },
  { path: '/about', label: 'about' },
  { path: '/contact', label: 'contact' },
]

function NavbarLogo() {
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
    <NavLink
      to="/"
      className="navbar-logo font-code"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label="Home"
    >
      <span className="logo-bracket">[</span>
      <span className="navbar-logo-name" style={{ width: `${targetLength}ch` }}>{text}</span>
      <span className="logo-bracket">]</span>
    </NavLink>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [prevPath, setPrevPath] = useState(location.pathname)
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname)
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Main navigation">
      <div className="navbar-inner">
        {/* Logo / Identity */}
        <NavbarLogo />

        {/* Desktop nav links */}
        <ul className="navbar-links" role="list">
          {navLinks.map(({ path, label }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `navbar-link font-code ${isActive ? 'navbar-link--active' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* GitHub icon link */}
        <a
          href="https://github.com/chandraprakxsh"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-gh"
          aria-label="GitHub profile"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
        </a>

        {/* Mobile hamburger */}
        <button
          className={`navbar-hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar-mobile ${menuOpen ? 'navbar-mobile--open' : ''}`} aria-hidden={!menuOpen}>
        <ul role="list">
          {navLinks.map(({ path, label }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `navbar-mobile-link font-code ${isActive ? 'navbar-mobile-link--active' : ''}`
                }
              >
                <span className="navbar-mobile-num">{'>'}</span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <a
          href="https://github.com/chandraprakxsh"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-mobile-gh font-code"
        >
          [ github ]
        </a>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 1000;
          width: calc(100% - 48px);
          max-width: 1200px;
          border-radius: 12px;
          background: rgba(253, 250, 246, 0.95);
          border: 1px solid rgba(212, 197, 176, 0.7);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: background var(--t-mid) var(--ease),
                      box-shadow var(--t-mid) var(--ease);

          /* Lock text and border variables to light colors for contrast on this card */
          --text: #1C1410;
          --text-muted: #6B5B4E;
          --border: #D4C5B0;
          --border-light: #E2D7C8;
          --bg-card: #EDE4D6;
          --accent-soft: rgba(255, 77, 109, 0.12);
          --accent-mid: rgba(255, 77, 109, 0.25);
        }
        .navbar--scrolled {
          background: rgba(253, 250, 246, 0.98);
          box-shadow: 0 4px 24px rgba(28, 20, 16, 0.08);
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          gap: 32px;
          padding: 12px 20px;
        }
        .navbar-logo {
          display: inline-flex;
          align-items: center;
          font-family: var(--font-code);
          font-size: 0.95rem;
          font-weight: 500;
          line-height: 1;
          color: var(--text);
          user-select: none;
          transition: color var(--t-fast) var(--ease);
          margin-right: auto;
          text-decoration: none;
        }
        .navbar-logo:hover {
          color: var(--accent);
        }
        .logo-bracket {
          color: var(--accent);
          display: inline-block;
          line-height: 1;
          transition: transform 0.3s var(--ease-spring);
        }
        .navbar-logo:hover .logo-bracket:first-child {
          transform: translateX(-3px);
        }
        .navbar-logo:hover .logo-bracket:last-child {
          transform: translateX(3px);
        }
        .navbar-logo-name {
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
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .navbar-link {
          font-size: 0.78rem;
          font-weight: 400;
          letter-spacing: 0.04em;
          color: var(--text-muted);
          padding: 5px 12px;
          border-radius: 6px;
          border: 1px solid transparent;
          transition: color var(--t-fast) var(--ease),
                      background var(--t-fast) var(--ease),
                      border-color var(--t-fast) var(--ease);
        }
        .navbar-link:hover {
          color: var(--text);
          background: var(--bg-card);
          border-color: var(--border);
        }
        .navbar-link--active {
          color: var(--accent) !important;
          background: var(--accent-soft) !important;
          border-color: var(--accent-mid) !important;
        }
        .navbar-gh {
          display: flex;
          align-items: center;
          color: var(--text-muted);
          transition: color var(--t-fast) var(--ease);
        }
        .navbar-gh:hover { color: var(--accent); }
        .navbar-hamburger {
          display: none;
          flex-direction: column;
          gap: 4px;
          width: 22px;
          padding: 2px;
        }
        .navbar-hamburger span {
          display: block;
          width: 100%;
          height: 1.5px;
          background: var(--text);
          border-radius: 2px;
          transition: transform var(--t-mid) var(--ease), opacity var(--t-mid) var(--ease);
        }
        .navbar-hamburger.open span:nth-child(1) { transform: translateY(5.5px) rotate(45deg); }
        .navbar-hamburger.open span:nth-child(2) { opacity: 0; }
        .navbar-hamburger.open span:nth-child(3) { transform: translateY(-5.5px) rotate(-45deg); }

        .navbar-mobile {
          display: none;
          padding: 0 20px 16px;
          border-top: 1px solid var(--border);
        }
        .navbar-mobile--open { display: block; }
        .navbar-mobile li + li { margin-top: 4px; }
        .navbar-mobile-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--text-muted);
          padding: 10px 0;
          border-bottom: 1px solid var(--border-light);
          transition: color var(--t-fast) var(--ease);
        }
        .navbar-mobile-link:hover, .navbar-mobile-link--active { color: var(--accent); }
        .navbar-mobile-num { color: var(--accent); font-size: 0.7rem; }
        .navbar-mobile-gh {
          display: inline-block;
          margin-top: 16px;
          font-size: 0.78rem;
          color: var(--text-muted);
          border: 1px solid var(--border);
          border-radius: 4px;
          padding: 6px 12px;
          transition: color var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease);
        }
        .navbar-mobile-gh:hover {
          color: var(--accent);
          border-color: var(--accent-mid);
        }

        @media (max-width: 768px) {
          .navbar {
            top: 12px;
            width: calc(100% - 24px);
          }
          .navbar-links, .navbar-gh { display: none; }
          .navbar-hamburger { display: flex; }
        }
      `}</style>
    </nav>
  )
}
