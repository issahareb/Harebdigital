/** Procedural light field, independent of the assistant and any stored data.
 * Coordinates are in a 1000 unit square. The background textures are generated
 * once. The tilted particle lanes, their light trails and the core are live. */
const { cos, sin, PI, pow } = Math
const tau = PI * 2

export function paintField(canvas: HTMLCanvasElement, violet: boolean) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const [ink, primary, second, hot, ice] = violet
    ? ['#08071a', '#9b55ff', '#269aff', '#f8beff', '#88ffff']
    : ['#040f0c', '#83cf19', '#00ada0', '#eeff8d', '#9cffe0']
  let seed = 1983
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const scatter = () => rand() + rand() + rand() - 1.5
  const make = (size: number) => {
    const layer = document.createElement('canvas')
    layer.width = layer.height = size
    const c = layer.getContext('2d')!
    c.translate(size / 2, size / 2)
    return c
  }
  const shade = (c: CanvasRenderingContext2D, r: number, stops: [number, string][]) => {
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r)
    for (const [at, color] of stops) g.addColorStop(at, color)
    c.fillStyle = g
    c.fillRect(-r, -r, r * 2, r * 2)
  }
  const light = (color: string) => {
    const c = make(96)
    shade(c, 48, [
      [0, '#ffffff'],
      [0.047, '#ffffff'],
      [0.11, color],
      [0.22, color + '68'],
      [0.49, color + '18'],
      [1, color + '00'],
    ])
    return c.canvas
  }
  const spark = light(hot),
    frost = light(ice)
  // Differential rotation makes the two halos shear like a fluid.
  function corona(outer: boolean) {
    const c = make(800)
    c.globalCompositeOperation = 'lighter'
    const radius = outer ? 268 : 156
    for (let i = 0; i < 235; i++) {
      const a = rand() * tau,
        k = rand(),
        span = 0.16 + rand() * 1.65
      c.lineWidth = 0.4 + rand() * 0.8
      c.strokeStyle = i % 4 === 0 ? ice : i % 2 ? hot : primary
      c.globalAlpha = 0.04 + 0.21 * rand()
      c.beginPath()
      for (let j = 0; j <= 96; j++) {
        const w = j / 96,
          t = a + span * w
        const rise = sin(PI * w)
        const r =
          radius +
          (outer ? 1 : -1) * k * rise * (12 + 43 * pow(sin(3 * t), 2) + 11 * sin(13 * t)) +
          scatter() * 1.7
        c.lineTo(r * cos(t), r * sin(t))
      }
      c.stroke()
    }
    for (let i = 0; i < 10500; i++) {
      const a = rand() * tau
      const storm = sin(a * 5 + cos(a * 3) * 2) * 0.5 + 0.5
      const l = (outer ? 66 : 92) * pow(rand(), 2.3) * (0.31 + storm) + scatter() * 5
      const r = radius + l,
        b = a - l * 0.003
      const x = r * cos(b),
        y = r * sin(b)
      c.globalAlpha = 0.08 + 0.6 * rand()
      c.fillStyle = i % 5 ? hot : ice
      const d = 0.5 + rand() * 1.65
      c.fillRect(x, y, d, d)
      if (i % 179 === 0) c.drawImage(i % 2 ? spark : frost, x - 12, y - 12, 24, 24)
    }
    return c.canvas
  }
  const shell = corona(true),
    plasma = corona(false)
  const dust = make(1000)
  shade(dust, 494, [
    [0, ink + '00'],
    [0.47, second + '25'],
    [0.59, primary + '28'],
    [0.9, second + '08'],
    [1, second + '00'],
  ])
  for (let i = 0; i < 2250; i++) {
    const a = rand() * tau,
      r = 210 + rand() * 274,
      d = 0.46 + rand() ** 3 * 1.95
    dust.fillStyle = i % 2 ? ice : hot
    dust.globalAlpha = rand() ** 2 * 0.93
    dust.fillRect(r * cos(a), r * sin(a), d, d)
  }
  const sphere = make(630)
  shade(sphere, 309, [
    [0, ink],
    [0.35, ink],
    [0.64, primary + '3a'],
    [0.74, second + '32'],
    [0.8, ink + 'ee'],
    [0.85, primary + '84'],
    [0.864, hot],
    [0.87, primary + 'a6'],
    [0.9, primary + '30'],
    [1, primary + '00'],
  ])
  const disk = make(600)
  shade(disk, 298, [
    [0, ink],
    [0.44, ink],
    [0.5, second + 'c0'],
    [0.535, hot],
    [0.57, primary + '8c'],
    [0.68, ink + '26'],
    [0.89, ink + 'eb'],
    [1, ink + '00'],
  ])
  // A filament is a tube unrolled into fine nested, inclined circular paths.
  const routes = Array.from({ length: 3 }, (_, n) => ({
    angle: [-0.31, 0.84, -1.13][n],
    radius: [423, 353, 340][n],
    open: [0.32, 0.66, 0.48][n],
    lanes: Array.from({ length: n === 0 ? 39 : 19 }, (_, i) => ({
      spread: scatter(),
      phase: rand() * tau,
      pace: 0.07 + rand() * 0.25,
      start: rand() * tau,
      length: rand() * 2.85 + 0.22,
      signal: i % 5 === 0,
      glint: i % 7 === 0,
    })),
  }))
  const signals = Array.from({ length: 138 }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / 138,
      a = i * 2.39996323,
      r = Math.sqrt(1 - y * y)
    return { x: r * cos(a), y, z: r * sin(a), x2: 0, y2: 0, l: 0 }
  })
  const edges: [number, number][] = []
  signals.forEach((v, i) => {
    for (let j = 0; j < i; j++) {
      const u = signals[j]
      if (u.x * v.x + u.y * v.y + u.z * v.z > 0.932) edges.push([i, j])
    }
  })
  return (time: number, mx: number, my: number, scroll: number, boost: number, phase: number) => {
    const size = canvas.width,
      k = size / 1000
    ctx.setTransform(k, 0, 0, k, size / 2, size / 2)
    ctx.clearRect(-500, -500, 1000, 1000)
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    function tile(img: HTMLCanvasElement, angle: number, scale: number, alpha: number) {
      ctx!.save()
      ctx!.rotate(angle)
      ctx!.scale(scale, scale)
      ctx!.globalAlpha = alpha
      ctx!.drawImage(img, -img.width / 2, -img.height / 2)
      ctx!.restore()
    }
    const glow = (x: number, y: number, d: number, blue = false) => {
      ctx.drawImage(blue ? frost : spark, x - d / 2, y - d / 2, d, d)
    }
    const spin = time * 0.16 + scroll * 0.7 + phase * 0.6
    const breath = sin(time * 1.42) * 0.5 + 0.5
    tile(dust.canvas, -spin * 0.24, 1, 0.95)
    ctx.translate(22 * mx, 20 * my)
    const ring = (front: boolean) => {
      routes.forEach(({ angle, radius, open, lanes }, n) => {
        const pitch =
          angle + sin(time * 0.32 + n) * 0.16 + scroll * 0.42 + phase * (n === 1 ? -0.61 : 0.54) + mx * 0.19
        const height = open + 0.105 * sin(time * 0.45 + n) + my * 0.12 + boost * 0.075
        ctx.save()
        ctx.rotate(pitch)
        const rad = radius + sin(time * 0.67 + n) * 12
        ctx.strokeStyle = n === 2 ? ice : hot
        ctx.lineWidth = 1.1
        ctx.globalAlpha = front ? 0.29 : 0.14
        ctx.beginPath()
        ctx.ellipse(0, 0, rad, rad * height, 0, front ? 0 : PI, front ? PI : tau)
        ctx.stroke()
        // The arcs pass behind the glass on the far side and over it on return.
        ctx.save()
        ctx.beginPath()
        ctx.rect(-510, front ? 0 : -510, 1020, 510)
        ctx.clip()
        lanes.forEach((p, i) => {
          const a = p.start + time * (p.pace + 0.14) * (n === 1 ? -1 : 1) + scroll + phase
          const v = rad + p.spread * (n ? 20 : 34) + 6 * sin(time + p.phase)
          const b = Math.max(4, v * height + p.spread * 21)
          ctx.strokeStyle = n === 2 || i % 4 === 3 ? ice : hot
          ctx.lineWidth = p.signal ? 1.45 : 0.85
          ctx.globalAlpha = (front ? 0.87 : 0.5) * (p.signal ? 0.74 : 0.19)
          ctx.beginPath()
          ctx.ellipse(0, 0, v, b, 0, a - p.length, a)
          ctx.stroke()
          if (p.signal || p.glint) {
            const x = v * cos(a),
              y = b * sin(a)
            ctx.globalAlpha = 0.8
            glow(x, y, (p.glint ? 55 : 29) * (1 + boost * 0.45), n === 2)
            if (p.glint) {
              ctx.globalAlpha = 0.21
              glow(x, y, 120, n === 2)
            }
          }
        })
        ctx.restore()
        ctx.restore()
      })
    }
    ring(false)
    ctx.save()
    // Scroll changes spin, light and wave intensity without zooming the core.
    ctx.globalCompositeOperation = 'source-over'
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.arc(0, 0, 267, 0, tau)
    ctx.fill()
    tile(disk.canvas, 0, 1, 0.91)
    ctx.globalCompositeOperation = 'lighter'
    tile(sphere.canvas, 0, 1, 0.85)
    tile(shell, spin, 1 + breath * 0.017, 0.71)
    tile(plasma, -spin * 1.8, 1 + breath * 0.05, 0.95)
    // Polar waves travel at different speeds and braid around the central lattice.
    const compact = size < 850
    const sample = compact ? 112 : 168
    const count = compact ? 29 : 48
    for (let j = 0; j < count; j++) {
      const u = j / (count - 1),
        a = u * PI * 2
      ctx.globalAlpha = (compact ? 0.22 : 0.155) + 0.085 * cos(a)
      ctx.strokeStyle = j % 3 === 0 ? ice : hot
      ctx.lineWidth = compact ? 1.6 : 1
      ctx.beginPath()
      for (let i = 0; i <= sample; i++) {
        const t = (i * tau) / sample
        const wobble = sin(3 * t + spin * 2 + a * 0.7) + 0.4 * sin(t * 5 - time + a)
        const r = 193 + 36 * cos(a + time * 0.42) + wobble * (25 + boost * 18)
        const twist = t + 0.21 * sin(a + 2 * t + spin)
        ctx.lineTo(cos(twist) * r, sin(twist) * r)
      }
      ctx.closePath()
      ctx.stroke()
    }
    const a = spin * 2 + mx * 0.8,
      b = time * 0.23 + my * 0.8
    for (const p of signals) {
      const z = sin(a) * p.x + cos(a) * p.z
      p.l = (p.y * sin(b) + z * cos(b) + 1) * 0.5
      const d = (95 + breath * 12) * (0.9 + 0.15 * p.l)
      p.x2 = (cos(a) * p.x - sin(a) * p.z) * d
      p.y2 = (p.y * cos(b) - z * sin(b)) * d
    }
    ctx.lineWidth = 1.35
    ctx.strokeStyle = ice
    for (const [i, j] of edges) {
      const p = signals[i],
        q = signals[j]
      ctx.globalAlpha = 0.08 + 0.35 * p.l
      ctx.beginPath()
      ctx.moveTo(p.x2, p.y2)
      ctx.lineTo(q.x2, q.y2)
      ctx.stroke()
    }
    signals.forEach((p, i) => {
      ctx.globalAlpha = 0.17 + 0.83 * p.l
      glow(p.x2, p.y2, (i % 11 ? 16 : 47) * (0.9 + 0.35 * sin(i + time * 2)), i % 3 === 0)
    })
    for (let i = 0; i < 4; i++) {
      const angle = spin * (i % 2 ? 2 : -1.7) + i * 1.6
      const d = 160 + (i % 2) * 109
      ctx.globalAlpha = 0.8
      glow(cos(angle) * d, sin(angle) * d, 100, i % 2 === 0)
    }
    ctx.restore()
    ring(true)
    ctx.restore()
  }
}
