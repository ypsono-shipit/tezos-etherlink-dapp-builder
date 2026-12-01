// Hero terrain field, ported from the v2 cell grid (seed 7319).
// hero framing: no mode chrome, softer coast, open centre ellipse
// (about 60% by 54%, centre 50% / 47%). Opaque field. Pointer wash
// and click ripple stay on. Nothing is drawn as type.

type RGB = readonly [number, number, number]

type Dot = {
  x: number
  y: number
  gi: number
  gj: number
  land: number
  r: number
  tw: number
  sp: number
  th: number
  c: RGB
  set: RGB[]
  ph: number
  patch: number
}

type Ripple = { x: number; y: number; t0: number }

const SEED = 7319
const PERIOD = 6
const PITCH = 13.5
const TRAIL_N = 16
const FIELD = '#0B0D14'

// Live page hues for the hero ramp, plus the near white wash.
const COAST: RGB = [79, 123, 255] // #4F7BFF
const COAST_2: RGB = [47, 91, 255] // #2F5BFF
const MID: RGB = [42, 75, 224] // #2A4BE0
const NAVY: RGB = [28, 35, 62] // #1C233E
const DEEP: RGB = [26, 42, 143] // #1A2A8F
const DEEPER: RGB = [18, 26, 85] // #121A55
const PALE: RGB = [199, 214, 255] // #C7D6FF
const SPECK: RGB = [157, 184, 255] // #9DB8FF
const WASH: RGB = [240, 244, 255]

const PULSES = [
  { s: 0.62, d: 0.95, a: [0.66, 0.30], b: [0.50, 0.42], r0: 140, r1: 560 },
  { s: 2.20, d: 1.00, a: [0.26, 0.55], b: [0.40, 0.64], r0: 140, r1: 600 },
  { s: 3.80, d: 1.00, a: [0.58, 0.84], b: [0.72, 0.68], r0: 140, r1: 560 },
]

const smooth = (t: number) => t * t * (3 - 2 * t)
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const sstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

function hash3(a: number, b: number, c: number) {
  let x = Math.imul(a | 0, 0x27d4eb2d) ^ Math.imul(b | 0, 0x165667b1) ^ Math.imul(c | 0, 0x9e3779b1) ^ SEED
  x = Math.imul(x ^ (x >>> 15), 0x85ebca6b)
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35)
  x ^= x >>> 16
  return (x >>> 0) / 4294967296
}

function vnoise(x: number, y: number, k: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const fx = smooth(x - xi)
  const fy = smooth(y - yi)
  const a = hash3(xi, yi, k)
  const b = hash3(xi + 1, yi, k)
  const c = hash3(xi, yi + 1, k)
  const d = hash3(xi + 1, yi + 1, k)
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy
}

function fbm(x: number, y: number, k: number, oct: number) {
  let sum = 0
  let amp = 0.5
  let norm = 0
  let px = x
  let py = y
  for (let o = 0; o < oct; o++) {
    sum += amp * vnoise(px, py, k + o * 17)
    norm += amp
    px = px * 2.03 + 3.1
    py = py * 2.03 - 1.7
    amp *= 0.5
  }
  return sum / norm
}

export function attachTerrainField(canvas: HTMLCanvasElement) {
  const maybe = canvas.getContext('2d', { alpha: false })
  if (!maybe) return () => {}
  const ctx: CanvasRenderingContext2D = maybe

  let width = 0
  let height = 0
  let dots: Dot[] = []
  let raf = 0
  let running = false
  let now = 0
  let t0 = 0
  let simT = 0
  let sizeKey = ''

  const ptr = {
    x: 0,
    y: 0,
    sx: 0,
    sy: 0,
    inside: false,
    presence: 0,
    trail: [] as number[][],
    trailAcc: 0,
    ripples: [] as Ripple[],
  }

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

  function heroBias(x: number, y: number) {
    const nx = (x - width / 2) / (width * 0.3)
    const ny = (y - height * 0.47) / (height * 0.27)
    return Math.exp(-(nx * nx + ny * ny) * 1.3)
  }

  function build() {
    const cols = Math.ceil(width / PITCH) + 2
    const rows = Math.ceil(height / PITCH) + 2
    const ox = (width - (cols - 1) * PITCH) / 2
    const oy = (height - (rows - 1) * PITCH) / 2
    const i0 = -Math.floor(cols / 2)
    const j0 = -Math.floor(rows / 2)
    const n = cols * rows
    const val = new Float32Array(n)
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = (i + i0) * 0.03 + 11.3
        const y = (j + j0) * 0.03 - 4.7
        const wx = fbm(x * 0.7, y * 0.7, 101, 3) - 0.5
        const wy = fbm(x * 0.7 + 5.2, y * 0.7 + 1.3, 202, 3) - 0.5
        val[j * cols + i] = fbm(x + wx * 2, y + wy * 2, 303, 4) + 0.035 * (hash3(i + i0, j + j0, 909) - 0.5) - 0.28 * heroBias(ox + i * PITCH, oy + j * PITCH)
      }
    }
    const sorted = Array.from(val).sort((a, b) => a - b)
    const thr = sorted[Math.floor(n * 0.6)]
    const land = new Uint8Array(n)
    for (let k = 0; k < n; k++) land[k] = val[k] > thr ? 1 : 0
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 1; j < rows - 1; j++) {
        for (let i = 1; i < cols - 1; i++) {
          const k = j * cols + i
          let neighbours = 0
          for (let dj = -1; dj <= 1; dj++) {
            for (let di = -1; di <= 1; di++) {
              if (di || dj) neighbours += land[k + dj * cols + di]
            }
          }
          if (land[k] && neighbours <= 2) land[k] = 0
          else if (!land[k] && neighbours >= 7) land[k] = 1
        }
      }
    }
    const dist = new Uint8Array(n).fill(255)
    const queue: number[] = []
    for (let k = 0; k < n; k++) {
      if (!land[k]) {
        dist[k] = 0
        queue.push(k)
      }
    }
    for (let qi = 0; qi < queue.length; qi++) {
      const k = queue[qi]
      const i = k % cols
      const j = (k / cols) | 0
      for (let dj = -1; dj <= 1; dj++) {
        for (let di = -1; di <= 1; di++) {
          const ii = i + di
          const jj = j + dj
          if (ii < 0 || jj < 0 || ii >= cols || jj >= rows) continue
          const kk = jj * cols + ii
          if (dist[kk] > dist[k] + 1) {
            dist[kk] = dist[k] + 1
            queue.push(kk)
          }
        }
      }
    }
    const next: Dot[] = []
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const k = j * cols + i
        const gi = i + i0
        const gj = j + j0
        const x = ox + i * PITCH
        const y = oy + j * PITCH
        const r1 = hash3(gi, gj, 1)
        const r2 = hash3(gi, gj, 2)
        const r3 = hash3(gi, gj, 3)
        if (!land[k]) {
          if (r1 < 0.0025) {
            next.push({
              x, y, gi, gj, land: 0, c: NAVY, r: 1.6 + r2 * 2.4, tw: 0, sp: 0, th: 1, set: [], ph: 0, patch: 0,
            })
          }
          continue
        }
        const d = dist[k]
        const zone = fbm(gi * 0.11 + 40, gj * 0.11 - 9, 404, 3)
        let set: RGB[]
        let radius: number
        if (d === 1) {
          set = r1 < 0.9 ? [COAST, COAST_2] : [MID]
          radius = 5
        } else if (d === 2) {
          set = r1 < 0.62 ? [COAST, COAST_2] : [MID, DEEP]
          radius = r1 < 0.62 ? 5 : 4.6
        } else if (d === 3 && r1 < 0.14) {
          set = [COAST_2, MID]
          radius = 4.7
        } else {
          const big = zone > 0.5 ? 0.62 : 0.38
          if (r1 < 0.035) {
            set = [COAST_2, MID]
            radius = 4.6
          } else if (r2 < big) {
            set = r1 < 0.25 ? [MID, DEEP] : [DEEP, DEEP, DEEPER]
            radius = 4.3 + r3 * 0.7
          } else {
            set = [DEEPER, NAVY, DEEP, DEEPER]
            radius = 1.4 + r3 * 2.4
          }
        }
        let sp = 0
        const rs = hash3(gi, gj, 4)
        if (d >= 2 && rs < 0.008) sp = 2
        else if (rs > 1 - 0.014) sp = hash3(gi, gj, 7) < 0.5 ? 1 : 3
        next.push({
          x, y, gi, gj, land: 1, set, r: radius, c: set[0],
          tw: (d >= 3 && r2 > 0.5) || (d <= 2 && r2 > 0.9) ? 2 + Math.floor(r3 * 4) : 0,
          ph: hash3(gi, gj, 5),
          sp,
          th: 0.18 + 0.62 * hash3(gi, gj, 6),
          patch: 0.6 * fbm(gi * 0.16, gj * 0.16, 505, 2) + 0.4 * hash3(gi, gj, 506),
        })
      }
    }
    dots = next
  }

  function idleWash(x: number, y: number, t: number, patch: number) {
    const tt = ((t % PERIOD) + PERIOD) % PERIOD
    let field = 0
    const sx = width / 1080
    const sy = height / 1350
    const scale = Math.min(sx, sy) * 0.5 + 0.5
    for (const pulse of PULSES) {
      const u = (tt - pulse.s) / pulse.d
      if (u <= 0 || u >= 1) continue
      const envelope = Math.sin(Math.PI * u) ** 0.8
      const cx = mix(pulse.a[0], pulse.b[0], smooth(u)) * width
      const cy = mix(pulse.a[1], pulse.b[1], smooth(u)) * height
      const radius = mix(pulse.r0, pulse.r1, Math.sqrt(u)) * scale
      const distance = Math.hypot(x - cx, y - cy)
      field = Math.max(field, envelope * (0.7 + 0.55 * patch) * (1 - sstep(radius * 0.5, radius * 1.02, distance + (patch - 0.5) * radius * 0.6)))
    }
    return field
  }

  function pointerField(x: number, y: number, t: number, patch: number) {
    let field = 0
    const reach = 150
    if (ptr.presence > 0 && ptr.trail.length) {
      const trail = ptr.trail
      for (let i = 0; i < trail.length; i += 2) {
        const weight = (1 - i / TRAIL_N) ** 1.4
        const radius = reach * (1 - 0.35 * i / TRAIL_N)
        const dx = x - trail[i][0]
        const dy = y - trail[i][1]
        const d2 = (dx * dx + dy * dy) / (radius * radius)
        if (d2 < 4) field = Math.max(field, weight * Math.exp(-d2 * 1.6))
      }
      field *= ptr.presence * (0.75 + 0.5 * patch)
    }
    for (const ripple of ptr.ripples) {
      const u = (t - ripple.t0) / 2
      if (u < 0 || u > 1) continue
      const radius = 30 + 560 * u
      const widthBand = 34 + 40 * u
      const delta = Math.hypot(x - ripple.x, y - ripple.y) - radius
      field = Math.max(field, (1 - u) ** 1.2 * Math.exp(-(delta * delta) / (widthBand * widthBand)) * (0.8 + 0.4 * patch))
    }
    return field
  }

  function stepPointer(dt: number, t: number) {
    const k = 1 - Math.exp(-dt / 0.055)
    if (ptr.inside) {
      ptr.sx += (ptr.x - ptr.sx) * k
      ptr.sy += (ptr.y - ptr.sy) * k
    }
    ptr.presence = clamp(ptr.presence + (ptr.inside ? dt / 0.25 : -dt / 0.6), 0, 1)
    ptr.trailAcc += dt
    while (ptr.trailAcc >= 1 / 60) {
      ptr.trailAcc -= 1 / 60
      ptr.trail.unshift([ptr.sx, ptr.sy])
      if (ptr.trail.length > TRAIL_N) ptr.trail.pop()
    }
    ptr.ripples = ptr.ripples.filter((ripple) => t - ripple.t0 < 2.2)
  }

  function advance(t: number) {
    if (t < simT || t - simT > 1) simT = t - 1 / 60
    while (simT < t - 1e-9) {
      const dt = Math.min(1 / 120, t - simT)
      simT += dt
      stepPointer(dt, simT)
    }
  }

  function draw(t: number) {
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
    ctx.fillStyle = FIELD
    ctx.fillRect(0, 0, width, height)
    const tt = ((t % PERIOD) + PERIOD) % PERIOD
    const idleScale = 0.7 * (1 - 0.8 * ptr.presence)
    const tau = Math.PI * 2
    for (const dot of dots) {
      let colour: RGB
      let radius = dot.r
      if (!dot.land) {
        colour = dot.c
        ctx.fillStyle = `rgb(${colour[0]},${colour[1]},${colour[2]})`
        ctx.beginPath()
        ctx.arc(dot.x, dot.y, radius, 0, tau)
        ctx.fill()
        continue
      }
      if (dot.tw) {
        const ep = Math.floor(tt / PERIOD * dot.tw * 4 + dot.ph * 4) % (dot.tw * 4)
        colour = dot.set[Math.floor(hash3(dot.gi, dot.gj, 50 + ep) * dot.set.length)]
      } else {
        colour = dot.set[Math.floor(dot.ph * dot.set.length)]
      }
      if (dot.sp) {
        const on = hash3(dot.gi, dot.gj, 70 + Math.floor(tt / PERIOD * 6 + dot.ph * 6) % 6) < 0.75
        if (on) {
          colour = dot.sp === 2 ? SPECK : dot.sp === 3 ? SPECK : PALE
          radius = dot.sp === 2 ? 4.4 : (dot.r > 3 ? 4.4 : 2.2)
        }
      }
      let red = colour[0]
      let gy = colour[1]
      let blue = colour[2]
      const idle = idleWash(dot.x, dot.y, t, dot.patch) * idleScale
      const pointer = pointerField(dot.x, dot.y, t, dot.patch)
      const lift = 1 - (1 - idle) * (1 - pointer)
      if (lift > 0.01) {
        const w = sstep(dot.th - 0.16, dot.th + 0.16, lift)
        const silver = 0.25 * (1 - w) * lift
        red = mix(red, WASH[0], w + silver)
        gy = mix(gy, WASH[1], w + silver)
        blue = mix(blue, WASH[2], w + silver)
        radius = mix(radius, 5.05, w * 0.9)
      }
      ctx.fillStyle = `rgb(${red | 0},${gy | 0},${blue | 0})`
      ctx.beginPath()
      ctx.arc(dot.x, dot.y, radius, 0, tau)
      ctx.fill()
    }
  }

  function render(t: number) {
    if (width < 2 || height < 2) return
    advance(t)
    draw(t)
  }

  function reduced() {
    return motion.matches
  }

  function quiet() {
    return reduced() && !ptr.inside && ptr.presence <= 0 && ptr.ripples.length === 0
  }

  function stop() {
    running = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  function frame(ts: number) {
    now = (ts - t0) / 1000
    render(now)
    if (!running) return
    if (document.hidden || quiet()) {
      stop()
      return
    }
    raf = requestAnimationFrame(frame)
  }

  function start() {
    if (running || document.hidden) return
    if (quiet()) {
      render(now)
      return
    }
    running = true
    t0 = performance.now() - now * 1000
    raf = requestAnimationFrame(frame)
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3)
    const nextW = canvas.clientWidth
    const nextH = canvas.clientHeight
    if (nextW < 2 || nextH < 2) return
    const key = `${nextW}x${nextH}@${dpr}`
    width = nextW
    height = nextH
    if (key === sizeKey && dots.length) {
      render(now)
      return
    }
    sizeKey = key
    canvas.width = Math.round(nextW * dpr)
    canvas.height = Math.round(nextH * dpr)
    build()
    render(now)
  }

  function local(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  function onMove(event: PointerEvent) {
    const point = local(event)
    ptr.x = point.x
    ptr.y = point.y
    if (!ptr.inside) {
      ptr.sx = ptr.x
      ptr.sy = ptr.y
      ptr.trail.length = 0
    }
    ptr.inside = true
    start()
  }

  function onDown(event: PointerEvent) {
    onMove(event)
    const point = local(event)
    ptr.ripples.push({ x: point.x, y: point.y, t0: now })
    start()
  }

  function onLeave() {
    ptr.inside = false
    start()
  }

  function onUp(event: PointerEvent) {
    if (event.pointerType === 'touch') ptr.inside = false
    start()
  }

  function onVisibility() {
    if (document.hidden) stop()
    else start()
  }

  const observer = new ResizeObserver(() => resize())
  observer.observe(canvas)
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onLeave)
  document.addEventListener('visibilitychange', onVisibility)
  motion.addEventListener('change', start)
  resize()
  start()

  return () => {
    stop()
    observer.disconnect()
    canvas.removeEventListener('pointermove', onMove)
    canvas.removeEventListener('pointerdown', onDown)
    canvas.removeEventListener('pointerleave', onLeave)
    canvas.removeEventListener('pointerup', onUp)
    canvas.removeEventListener('pointercancel', onLeave)
    document.removeEventListener('visibilitychange', onVisibility)
    motion.removeEventListener('change', start)
  }
}
