import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { JoinSession, type CardState } from './joinGateEngine.ts'

export const JOINED_KEY = 'txbc-joined'

const JOIN = 0.8
const DISSOLVE_AT = 2.2
const DISSOLVE = 3.5

function readJoined() {
  try {
    return localStorage.getItem(JOINED_KEY) === '1'
  } catch {
    return false
  }
}

function remember() {
  try {
    localStorage.setItem(JOINED_KEY, '1')
  } catch {
    /* storage can be blocked; the gate still closes */
  }
}

function place(session: JoinSession, button: HTMLButtonElement) {
  const box = session.buttonBox()
  button.style.left = `${box.left}px`
  button.style.top = `${box.top}px`
  button.style.width = `${box.width}px`
  button.style.height = `${box.height}px`
}

function focusLanding() {
  const heading = document.querySelector('#page main h1')
  if (heading instanceof HTMLElement) {
    heading.tabIndex = -1
    heading.focus()
  }
}

export function JoinGate() {
  const [open, setOpen] = useState(() => typeof document !== 'undefined' && !readJoined())
  const [fading, setFading] = useState(false)
  const [hideButton, setHideButton] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const glRef = useRef<HTMLCanvasElement>(null)
  const flatRef = useRef<HTMLCanvasElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const sessionRef = useRef<JoinSession | null>(null)
  const frameRef = useRef(0)
  const runningRef = useRef(false)
  const reducedRef = useRef(false)
  const snapRef = useRef({ state: 'idle' as CardState, pulse: 0, uT: -1, time: 0 })
  const focusAfterClose = useRef(false)
  const closedRef = useRef(false)

  const close = useCallback(() => {
    if (closedRef.current) return
    closedRef.current = true
    remember()
    focusAfterClose.current = true
    setOpen(false)
  }, [])

  useEffect(() => {
    if (!open) return
    const page = document.getElementById('page')
    page?.setAttribute('inert', '')
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let dead = false
    const glCanvas = glRef.current
    const flatCanvas = flatRef.current
    const button = buttonRef.current
    if (!glCanvas || !flatCanvas || !button) return

    const boot = async () => {
      try {
        await document.fonts.load('700 50px "Inter Tight Variable"')
        await document.fonts.load('500 13px "Geist Mono Variable"')
      } catch {
        /* canvas falls back to the next family */
      }
      if (dead) return
      const session = new JoinSession(glCanvas, flatCanvas)
      if (dead) {
        session.destroy()
        return
      }
      sessionRef.current = session
      const redraw = () => {
        const snap = snapRef.current
        session.layout()
        session.draw(snap.state, snap.pulse, false)
        session.drawDone()
        session.present(snap.uT, snap.time)
        place(session, button)
      }
      redraw()
      button.focus()
      const onResize = () => redraw()
      window.addEventListener('resize', onResize)
      return () => window.removeEventListener('resize', onResize)
    }

    let detach = () => {}
    void boot().then((done) => {
      if (dead) done?.()
      else if (done) detach = done
    })

    return () => {
      dead = true
      detach()
      cancelAnimationFrame(frameRef.current)
      sessionRef.current?.destroy()
      sessionRef.current = null
      page?.removeAttribute('inert')
      document.documentElement.style.overflow = previous
    }
  }, [open])

  // Declared after the gate effect so `inert` is already gone when the heading takes focus.
  useEffect(() => {
    if (open || !focusAfterClose.current) return
    focusAfterClose.current = false
    focusLanding()
  }, [open])

  function join() {
    if (runningRef.current) return
    const session = sessionRef.current
    const button = buttonRef.current
    if (!session || !button) return
    runningRef.current = true
    setBusy(true)
    setPressed(false)
    setStatus('Joining.')
    const started = performance.now()
    const quick = reducedRef.current || session.mode === 'flat'
    const tick = (now: number) => {
      const elapsed = (now - started) / 1000
      if (quick) {
        const pulse = Math.min(elapsed, 0.35)
        snapRef.current = { state: 'proc', pulse, uT: -1, time: elapsed }
        session.draw('proc', pulse, false)
        session.present(-1, elapsed)
        if (elapsed < 0.35) {
          frameRef.current = requestAnimationFrame(tick)
          return
        }
        setStatus('You’re in. Welcome to the Tezos X Builders’ Club.')
        setFading(true)
        return
      }
      if (elapsed < JOIN) {
        snapRef.current = { state: 'proc', pulse: elapsed, uT: -1, time: elapsed }
        session.draw('proc', elapsed, false)
        session.present(-1, elapsed)
        frameRef.current = requestAnimationFrame(tick)
        return
      }
      const uT = elapsed - JOIN
      snapRef.current = { state: 'proc', pulse: JOIN, uT, time: elapsed }
      if (uT > 0.05 && !button.hidden) {
        setHideButton(true)
        dialogRef.current?.focus()
      }
      if (uT > 0.7) setStatus('You’re in. Welcome to the Tezos X Builders’ Club.')
      session.present(uT, elapsed)
      if (uT < DISSOLVE_AT + DISSOLVE) frameRef.current = requestAnimationFrame(tick)
      else close()
    }
    frameRef.current = requestAnimationFrame(tick)
  }

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Tezos X Builders’ Club"
      tabIndex={-1}
      data-gate="join"
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          event.preventDefault()
          if (!hideButton) buttonRef.current?.focus()
        }
      }}
      onTransitionEnd={(event) => {
        if (!fading) return
        if (event.target !== event.currentTarget) return
        if (event.propertyName !== 'opacity') return
        close()
      }}
      className={`fixed inset-0 z-[80] outline-none ${fading ? 'opacity-0 transition-opacity duration-300' : ''}`}
    >
      <canvas ref={glRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <canvas ref={flatRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <button
        ref={buttonRef}
        type="button"
        hidden={hideButton}
        aria-label={busy ? 'Joining' : 'Join the Tezos X Builders’ Club'}
        className="fixed m-0 cursor-pointer rounded-full border-0 bg-transparent p-0 outline-offset-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0D61FF]"
        onPointerDown={() => {
          if (runningRef.current) return
          setPressed(true)
          sessionRef.current?.draw('idle', 0, true)
          sessionRef.current?.present(-1, 0)
        }}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => {
          if (!pressed) return
          setPressed(false)
          sessionRef.current?.draw('idle', 0, false)
          sessionRef.current?.present(-1, 0)
        }}
        onClick={join}
      />
      <div role="status" aria-live="polite" className="sr-only">{status}</div>
    </div>,
    document.body,
  )
}
