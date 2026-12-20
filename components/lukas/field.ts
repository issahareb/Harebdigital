/** A procedural illustration. Geometry contains no records from the assistant. */
const tau = Math.PI * 2
const { sin, cos } = Math

function halo() {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 96
  const p = tile.getContext('2d')!
  const light = p.createRadialGradient(48, 48, 0, 48, 48, 48)
  light.addColorStop(0, '#fff')
  light.addColorStop(0.055, '#fbffd8')
  light.addColorStop(0.15, '#cbff70aa')
  light.addColorStop(0.38, '#b8ff5330')
  light.addColorStop(1, '#9aff2400')
  p.fillStyle = light
  p.fillRect(0, 0, 96, 96)
  return tile
}

export function paintField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const star = halo()
  // Keep the constellation stable when a route is revisited.
  let seed = 78
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const dust = Array.from({ length: 680 }, () => {
    const a = rand() * tau,
      r = 0.36 + rand() * 1.15
    return { x: cos(a) * r, y: sin(a) * r, depth: rand(), size: rand() }
  })
  const strands = 95,
    count = 156
  const table = Array.from({ length: count + 1 }, (_, i) => {
    const a = (i * tau) / count
    return { x: cos(a), y: sin(a), spiral: sin(a * 3), wave: cos(a * 2), bend: sin(a * 2) }
  })
  const nodes = Array.from({ length: 182 }, (_, i) => {
    const azimuth = i * 2.39996323,
      y = 1 - (2 * (i + 0.5)) / 182
    const radius = Math.sqrt(1 - y * y)
    return {
      x: cos(azimuth) * radius,
      y,
      z: sin(azimuth) * radius,
      px: 0,
      py: 0,
      brightness: 0,
      size: rand(),
    }
  })
  const edges: [number, number][] = []
  nodes.forEach((v, i) => {
    for (let j = 0; j < i; j++) {
      const u = nodes[j]
      if (u.x * v.x + u.y * v.y + u.z * v.z > 0.918 && rand() > 0.29) edges.push([i, j])
    }
  })
  return (time: number, mx: number, my: number, shift: number) => {
    const w = canvas.width,
      h = canvas.height,
      r = Math.min(w, h) * 0.349
    const angle = time * 0.116 + mx * 0.34 + shift * 0.55
    const tilt = -0.31 + sin(time * 0.24) * 0.13 + my * 0.26
    const ca = cos(angle),
      sa = sin(angle),
      ct = cos(tilt),
      st = sin(tilt)
    ctx.clearRect(0, 0, w, h)
    ctx.save()
    ctx.translate(w / 2, h / 2)
    ctx.globalCompositeOperation = 'lighter'
    const glow = (x: number, y: number, size: number) =>
      ctx.drawImage(star, x - size / 2, y - size / 2, size, size)
    ctx.fillStyle = '#edffb8'
    for (const p of dust) {
      const x = r * (p.x + 0.05 * sin(time * 0.17 + p.x) + mx * 0.1 * p.depth)
      const y = r * (p.y + 0.05 * cos(time * 0.3 + p.y) + my * 0.1 * p.depth)
      const s = 0.35 + (p.size * r) / 290
      ctx.globalAlpha = (0.18 + 0.46 * p.depth) * (1 + sin(p.size * 165 + time * 0.5)) * 0.64
      ctx.fillRect(x, y, s, s)
    }
    // A silk surface wraps the core. Adjacent loops share their points at the seam.
    ctx.save()
    ctx.rotate(tilt * 1.6)
    const offset = time * 0.47 + shift * 1.7
    const shear = cos(offset) * 0.21,
      lift = sin(offset) * 0.22
    ctx.lineWidth = Math.max(0.65, r * 0.0025)
    const film = ctx.createLinearGradient(-r, 0, r, 0)
    film.addColorStop(0, '#7fcdb6')
    film.addColorStop(0.42, '#edff97')
    film.addColorStop(0.72, '#b8ff59')
    film.addColorStop(1, '#fcffcd')
    ctx.strokeStyle = film
    const stride = w < 680 ? 2 : 1
    for (let j = 0; j < strands; j += stride) {
      const b = j / (strands - 1),
        a = tau * b
      const u = cos(a + angle),
        v = sin(a + angle),
        swell = sin(a * 3 + offset)
      const radius = 0.709 + 0.2 * u + 0.027 * swell
      ctx.globalAlpha = (0.115 + (0.13 * (v + 1)) / 2) * (stride === 2 ? 1.45 : 1)
      ctx.beginPath()
      for (let k = 0; k <= count; k++) {
        const p = table[k]
        const d = radius + 0.08 * (p.spiral * v + p.bend * u)
        const z = 0.28 * v + 0.36 * p.bend + lift * p.wave
        const perspective = r / (1 - z * 0.18)
        const x = perspective * (d * p.x + z * shear)
        const y = perspective * (d * p.y * (0.76 + 0.16 * u) + z * 0.51 + 0.083 * p.spiral)
        if (!k) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
    ctx.restore()
    // Project the sphere from 3D before connecting nearby points. Bright impulses
    // travel along edges, so a change of viewing angle never detaches a spark.
    for (const n of nodes) {
      const x = n.x * ca - n.z * sa,
        z = n.x * sa + n.z * ca
      const depth = n.y * st + z * ct
      const scale = (r * (0.96 + 0.038 * sin(3 * n.y + offset))) / (1 - 0.22 * depth)
      n.px = x * scale
      n.py = (n.y * ct - z * st) * scale
      n.brightness = (1 + depth) * 0.5
    }
    ctx.strokeStyle = '#cdff88'
    ctx.lineWidth = Math.max(0.55, r * 0.002)
    for (let i = 0; i < edges.length; i++) {
      const [a, b] = edges[i],
        n = nodes[a],
        m = nodes[b]
      ctx.globalAlpha = 0.041 + 0.2 * n.brightness
      ctx.beginPath()
      ctx.moveTo(n.px, n.py)
      ctx.lineTo(m.px, m.py)
      ctx.stroke()
      if (i % 13 === 0) {
        const t = (time * 0.32 + i * 0.227) % 1
        ctx.globalAlpha = sin(Math.PI * t) * n.brightness
        glow(n.px + (m.px - n.px) * t, n.py + (m.py - n.py) * t, r * 0.12)
      }
    }
    for (const n of nodes) {
      ctx.globalAlpha = 0.21 + 0.79 * n.brightness
      glow(n.px, n.py, r * (0.019 + 0.097 * n.size ** 3))
    }
    // Two outlying orbital tracks keep the silhouette open.
    for (let i = 0; i < 2; i++) {
      ctx.save()
      ctx.rotate(tilt + (i ? 0.73 : -0.29))
      const a = r * (1.34 - i * 0.07),
        b = r * (0.4 + i * 0.48 + sin(time * 0.18) * 0.06)
      ctx.globalAlpha = 0.33
      ctx.beginPath()
      ctx.ellipse(0, 0, a, b, 0, 0, tau)
      ctx.stroke()
      const t = (time * 0.28 + shift * 0.38) * (i ? -1 : 1) + (i ? 2.5 : 0.48)
      ctx.globalAlpha = 1
      glow(cos(t) * a, sin(t) * b, r * 0.2)
      ctx.restore()
    }
    ctx.restore()
  }
}
