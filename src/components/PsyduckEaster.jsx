import { useEffect, useRef, useCallback, useState } from 'react'
import Lightspeed from '../framer/Lightspeed'

/* ─────────────────────────────────────────────────────────────
   Psyduck Konga Easter Egg
   Triggered by: ↑ ↑ ↓ ↓ ← → ← → C P
   Self-contained React component — all canvas logic inlined.
───────────────────────────────────────────────────────────── */

// ── Tuning ────────────────────────────────────────────────────
const FRAME_COUNT = 4
const FRAME_DURATION = 0.10
const MAX_ENTITIES = 13
const SPAWN_INTERVAL = 1.5
const COLOR_INTERVAL = 0.4
const SPRITE_SRC = '/psyduck.png'
const AUDIO_SRC = '/konga.mp3'

// ── Random helpers ────────────────────────────────────────────
const Rnd = {
  float: (min, max) => Math.random() * (max - min) + min,
  int: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
  color: () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
}

// ── RoundedRect polyfill (applied once) ───────────────────────
function ensureRoundedRect() {
  if (!CanvasRenderingContext2D.prototype._hasRoundedRect) {
    CanvasRenderingContext2D.prototype.roundedRect = function (x, y, w, h, r) {
      if (w < 2 * r) r = w / 2
      if (h < 2 * r) r = h / 2
      this.beginPath()
      this.moveTo(x + r, y)
      this.arcTo(x + w, y, x + w, y + h, r)
      this.arcTo(x + w, y + h, x, y + h, r)
      this.arcTo(x, y + h, x, y, r)
      this.arcTo(x, y, x + w, y, r)
      this.closePath()
      return this
    }
    CanvasRenderingContext2D.prototype._hasRoundedRect = true
  }
}



// ── The overlay component ─────────────────────────────────────
function PsyduckKongaActive({ onClose }) {
  const [showExitConfirm, setShowExitConfirm] = useState(false)
  const canvasRef = useRef(null)
  const audioRef = useRef(null)
  const stateRef = useRef({
    entities: [],
    protagonist: null,
    sprites: {},
    colorTimer: 0,
    spawnTimer: 0,
    bgColor: '#000',
    boxColor: '#000',
    lastTime: 0,
    rafId: null,
    running: false,
  })

  // ── Entity factory ─────────────────────────────────────────
  const createEntity = useCallback((canvas, sprite) => {
    const W = canvas.width, H = canvas.height
    const fw = sprite.frames[0].width, fh = sprite.frames[0].height
    const scale = Rnd.float(0.4, 1.4)
    const sw = Math.round(fw * scale), sh = Math.round(fh * scale)
    const fromRight = Rnd.int(0, 1)
    const speed = Rnd.int(100, 180)
    const speedX = fromRight ? -speed : speed
    const startX = fromRight ? W : -sw
    const maxY = Math.max(0, H - sh)
    return {
      sprite,
      animFrame: Rnd.int(0, FRAME_COUNT - 1),
      time: 0,
      fx: startX,
      speed: { x: speedX, y: 0 },
      size: { w: sw, h: sh },
      origin: { x: startX, y: Rnd.int(0, maxY) },
      opacity: Rnd.float(0.3, 1.0),
      intrinsic: { w: fw, h: fh },
      isProtagonist: false,
    }
  }, [])

  // ── Main loop ──────────────────────────────────────────────
  const loopRef = useRef(null)
  const loop = useCallback((now) => {
    const s = stateRef.current
    if (!s.running) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dt = Math.min((now - s.lastTime) / 1000, 0.1)
    s.lastTime = now
    const W = canvas.width, H = canvas.height

    // Color cycling
    s.colorTimer += dt
    if (s.colorTimer >= COLOR_INTERVAL) {
      s.colorTimer = 0
      s.bgColor = Rnd.color()
      s.boxColor = Rnd.color()
    }

    // Spawn
    s.spawnTimer += dt
    if (s.spawnTimer >= SPAWN_INTERVAL && s.entities.length < MAX_ENTITIES && s.sprites.psyduck) {
      s.spawnTimer = 0
      s.entities.push(createEntity(canvas, s.sprites.psyduck))
    }

    // Protagonist
    if (!s.protagonist && s.sprites.psyduck) {
      const p = createEntity(canvas, s.sprites.psyduck)
      p.speed.x = 0
      p.opacity = 1
      p.isProtagonist = true
      s.entities.push(p)
      s.protagonist = p
    }

    // Keep protagonist centered
    if (s.protagonist) {
      const p = s.protagonist
      const maxD = Math.min(W * 0.35, H * 0.35, 280)
      const sc = Math.min(maxD / p.intrinsic.w, maxD / p.intrinsic.h)
      p.size = { w: Math.round(p.intrinsic.w * sc), h: Math.round(p.intrinsic.h * sc) }
      p.origin = {
        x: Math.round((W - p.size.w) / 2),
        y: Math.round((H - p.size.h) / 2),
      }
    }

    // Update entities
    const toRemove = []
    s.entities.forEach((e, i) => {
      e.time += dt
      if (e.time >= FRAME_DURATION) {
        e.time = 0
        e.animFrame = (e.animFrame + 1) % FRAME_COUNT
      }
      if (e.speed.x !== 0) {
        e.fx = (e.fx ?? e.origin.x) + e.speed.x * dt
        e.origin.x = Math.round(e.fx)
      }
      if (e.origin.x + e.size.w < 0 || e.origin.x > W) toRemove.push(i)
    })
    for (let i = toRemove.length - 1; i >= 0; i--) {
      if (s.entities[toRemove[i]] === s.protagonist) s.protagonist = null
      s.entities.splice(toRemove[i], 1)
    }

    // Render
    ctx.imageSmoothingEnabled = false
    ctx.globalAlpha = 1
    ctx.clearRect(0, 0, W, H)
    for (const e of s.entities) {
      ctx.globalAlpha = e.opacity
      const fr = e.sprite.frames[e.animFrame]
      ctx.drawImage(
        e.sprite.offscreen,
        fr.x, fr.y, fr.width, fr.height,
        e.origin.x, e.origin.y, e.size.w, e.size.h
      )
    }
    ctx.globalAlpha = 1

    s.rafId = requestAnimationFrame(loopRef.current)
  }, [createEntity])

  // ── Mount: load assets and start loop ────────────────────
  useEffect(() => {
    loopRef.current = loop
    ensureRoundedRect()
    const s = stateRef.current
    const audio = audioRef.current
    s.running = true

    // Size canvas to window
    const canvas = canvasRef.current
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    // Load sprite
    const img = new Image()
    img.onload = () => {
      const frameW = img.width / FRAME_COUNT
      const cropY = 363, cropH = 288
      const frames = Array.from({ length: FRAME_COUNT }, (_, i) => ({
        x: frameW * i, y: cropY, width: frameW, height: cropH,
      }))
      // Bake into offscreen canvas for perf
      const oc = document.createElement('canvas')
      oc.width = img.width
      oc.height = img.height
      const octx = oc.getContext('2d')
      octx.imageSmoothingEnabled = false
      octx.drawImage(img, 0, 0)
      s.sprites.psyduck = { frames, offscreen: oc }
      s.lastTime = performance.now()
      s.rafId = requestAnimationFrame(loopRef.current)
    }
    img.src = SPRITE_SRC

    // Play audio
    if (audio) {
      audio.volume = 0.7
      audio.play().catch(() => { })
    }

    return () => {
      s.running = false
      if (s.rafId) cancelAnimationFrame(s.rafId)
      window.removeEventListener('resize', onResize)
      if (audio) { audio.pause(); audio.currentTime = 0 }
      // Reset state for next invocation
      s.entities = []
      s.protagonist = null
      s.sprites = {}
      s.colorTimer = 0
      s.spawnTimer = 0
    }
  }, [loop])

  // ── Escape key to close ───────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') {
        setShowExitConfirm(prev => !prev)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div className="psyduck-overlay" role="dialog" aria-label="Psyduck Konga Easter Egg" aria-modal="true">
      <div className="psyduck-bg-wrap">
        <Lightspeed speed={1.2} particleCount={25} />
      </div>
      <canvas ref={canvasRef} className="psyduck-canvas" aria-hidden="true" />
      <audio ref={audioRef} src={AUDIO_SRC} loop aria-hidden="true" />

      {/* Top Left Exit Confirm Dialog / Button */}
      {!showExitConfirm ? (
        <button
          onClick={() => setShowExitConfirm(true)}
          className="psyduck-exit-btn font-code"
          aria-label="Exit Easter Egg"
        >
          esc
        </button>
      ) : (
        <div className="psyduck-exit-dialog font-code">
          <p className="exit-dialog-text">are you sure you want to escape reality? psy psy!?</p>
          <div className="exit-dialog-actions">
            <button onClick={onClose} className="exit-dialog-btn yes">yes</button>
            <button onClick={() => setShowExitConfirm(false)} className="exit-dialog-btn no">no</button>
          </div>
        </div>
      )}

      {/* Close hint */}
      <div className="psyduck-hint font-code" aria-live="polite">
        <span className="psyduck-hint-badge">🦆 psyduck konga!</span>
        <span>press <kbd>esc</kbd> to exit</span>
      </div>

      <style>{`
        .psyduck-overlay {
          position: fixed;
          inset: 0;
          z-index: 9000;
          animation: psyduck-fade-in 0.3s ease;
        }
        @keyframes psyduck-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .psyduck-bg-wrap {
          position: absolute;
          inset: 0;
          z-index: 1;
        }
        .psyduck-canvas {
          display: block;
          width: 100%;
          height: 100%;
          image-rendering: pixelated;
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
        }
        .psyduck-exit-btn {
          position: fixed;
          top: 24px;
          left: 24px;
          z-index: 10;
          background: #FFC529;
          color: #000000;
          border: none;
          outline: none;
          padding: 10px 20px;
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: 6px;
          box-shadow: 0 4px 14px rgba(255, 197, 41, 0.25);
          transition: transform 0.2s var(--ease-spring), box-shadow 0.2s var(--ease), background 0.2s var(--ease);
        }
        .psyduck-exit-btn:hover {
          transform: scale(1.05);
          background: #FFD15C;
          box-shadow: 0 6px 20px rgba(255, 197, 41, 0.4);
        }
        .psyduck-exit-dialog {
          position: fixed;
          top: 24px;
          left: 24px;
          z-index: 100;
          background: #FFC529;
          color: #000000;
          padding: 18px 24px;
          border-radius: 10px;
          box-shadow: 0 6px 20px rgba(255, 197, 41, 0.35);
          max-width: 320px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          animation: exit-dialog-pop 0.25s var(--ease-spring);
        }
        @keyframes exit-dialog-pop {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .exit-dialog-text {
          font-size: 0.82rem;
          font-weight: 600;
          line-height: 1.4;
          margin: 0;
        }
        .exit-dialog-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }
        .exit-dialog-btn {
          border: none;
          outline: none;
          padding: 6px 16px;
          font-size: 0.75rem;
          font-weight: 700;
          border-radius: 4px;
          transition: transform 0.2s var(--ease-spring), background 0.2s var(--ease);
        }
        .exit-dialog-btn.yes {
          background: #000000;
          color: #FFC529;
        }
        .exit-dialog-btn.yes:hover {
          transform: scale(1.05);
          background: #1c1410;
        }
        .exit-dialog-btn.no {
          background: rgba(0, 0, 0, 0.08);
          color: #000000;
          border: 1px solid rgba(0, 0, 0, 0.15);
        }
        .exit-dialog-btn.no:hover {
          transform: scale(1.05);
          background: rgba(0, 0, 0, 0.15);
        }
        .psyduck-hint {
          position: fixed;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(0,0,0,0.6);
          color: #fff;
          font-size: 0.75rem;
          letter-spacing: 0.06em;
          padding: 8px 18px;
          border-radius: 6px;
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(8px);
          white-space: nowrap;
          pointer-events: none;
        }
        .psyduck-hint-badge {
          color: #FFD700;
          font-weight: 600;
        }
        .psyduck-hint kbd {
          display: inline-block;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 3px;
          padding: 1px 6px;
          font-family: inherit;
          font-size: 0.7rem;
        }
      `}</style>
    </div>
  )
}

function PsyduckTrustGate({ onTrust, onCancel }) {
  // ESC key listener for cancel
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  return (
    <div className="trust-overlay" role="dialog" aria-modal="true" aria-label="Trust Confirmation">
      <button onClick={onTrust} className="btn-trust font-code">
        Trust me
      </button>
      <style>{`
        .trust-overlay {
          position: fixed;
          inset: 0;
          z-index: 9500;
          background: #000000;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: trust-fade 0.2s ease;
        }
        @keyframes trust-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .btn-trust {
          background: #FFC529; /* Psyduck Yellow */
          color: #000000;      /* Contrast Text */
          border: none;
          outline: none;
          padding: 14px 36px;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 10px;
          box-shadow: 0 4px 14px rgba(255, 197, 41, 0.25);
          transition: transform 0.25s var(--ease-spring), box-shadow 0.2s var(--ease), background 0.2s var(--ease);
        }
        .btn-trust:hover {
          transform: scale(1.08);
          background: #FFD15C;
          box-shadow: 0 6px 20px rgba(255, 197, 41, 0.4);
        }
      `}</style>
    </div>
  )
}

export default function PsyduckEaster({ onClose }) {
  const [trusted, setTrusted] = useState(false)

  if (!trusted) {
    return <PsyduckTrustGate onTrust={() => setTrusted(true)} onCancel={onClose} />
  }

  return <PsyduckKongaActive onClose={onClose} />
}
