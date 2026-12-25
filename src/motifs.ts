// Line-drawn SVG motifs. Everything uses currentColor / CSS variables so both looks and themes work.

const svg = (inner: string, label: string, viewBox = '0 0 200 200') =>
  `<svg class="motif" viewBox="${viewBox}" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">${inner}</svg>`

/** A DNA double helix on the left that resolves into a graph network on the right. */
export const helixToGraph = () => {
  const W = 400
  const H = 500
  const cx = 150
  const amp = 70
  const rungs: string[] = []
  let a = ''
  let b = ''
  for (let i = 0; i <= 60; i++) {
    const y = 30 + (i / 60) * (H - 60)
    const phase = (i / 60) * Math.PI * 5
    const x1 = cx + Math.sin(phase) * amp
    const x2 = cx - Math.sin(phase) * amp
    a += `${i ? 'L' : 'M'}${x1.toFixed(1)} ${y.toFixed(1)}`
    b += `${i ? 'L' : 'M'}${x2.toFixed(1)} ${y.toFixed(1)}`
    if (i % 3 === 0) {
      rungs.push(`<path d="M${x1.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y.toFixed(1)}" opacity="${(0.25 + 0.5 * Math.abs(Math.cos(phase))).toFixed(2)}"/>`)
    }
  }
  const nodes: [number, number][] = [
    [265, 90], [340, 150], [290, 220], [350, 290], [255, 320], [330, 395], [270, 440],
  ]
  const edges: [number, number][] = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [4, 6], [5, 6]]
  const hinges = [[215, 120, 0], [225, 250, 2], [210, 380, 4]]
  return `<svg class="motif motif-helix" viewBox="0 0 ${W} ${H}" role="img" aria-label="A DNA helix resolving into a network graph" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
    <path d="${a}" class="accent"/><path d="${b}"/>${rungs.join('')}
    ${hinges.map(([x, y, n]) => `<path d="M${x} ${y}L${nodes[n][0]} ${nodes[n][1]}" stroke-dasharray="3 5" opacity="0.5"/>`).join('')}
    ${edges.map(([i, j]) => `<path d="M${nodes[i][0]} ${nodes[i][1]}L${nodes[j][0]} ${nodes[j][1]}" opacity="0.6"/>`).join('')}
    ${nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 2 ? 9 : 6}" class="${i === 2 ? 'accent fill' : ''}"/>`).join('')}
  </svg>`
}

const ticks = (n: number, r1: number, r2: number, every = 5) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2
    const long = i % every === 0
    const ra = long ? r1 - 5 : r1
    return `<path d="M${100 + Math.sin(t) * ra} ${100 - Math.cos(t) * ra}L${100 + Math.sin(t) * r2} ${100 - Math.cos(t) * r2}" opacity="${long ? 1 : 0.5}"/>`
  }).join('')

export const motifs: Record<string, string> = {
  watches: svg(
    `<circle cx="100" cy="100" r="78"/><circle cx="100" cy="100" r="68" opacity="0.4"/>${ticks(60, 66, 72)}
     <path d="M100 100L100 54" stroke-width="2"/><path d="M100 100L130 118" stroke-width="2.6"/>
     <path d="M100 100L72 138" class="accent"/><circle cx="100" cy="100" r="3" class="accent fill"/>
     <path d="M76 20L82 4H118L124 20M76 180L82 196H118L124 180" opacity="0.6"/>`,
    'Line drawing of a watch dial',
  ),
  cars: svg(
    `<path d="M12 130V118q0-8 10-10l36-6 26-26q4-4 10-4h42q8 0 14 6l22 24 16 4q10 2 10 10v14z"/>
     <path d="M72 100l18-18h22v18zM120 100V82h18l18 18z" opacity="0.5"/>
     <circle cx="56" cy="132" r="17"/><circle cx="56" cy="132" r="6" class="accent"/>
     <circle cx="152" cy="132" r="17"/><circle cx="152" cy="132" r="6" class="accent"/>
     <path d="M6 152h188" opacity="0.5"/><path d="M20 70h30M10 82h26" opacity="0.35"/>`,
    'Line drawing of a sports car in profile',
  ),
  fragrances: svg(
    `<rect x="52" y="82" width="96" height="100" rx="10"/><path d="M72 82V66h56v16"/>
     <rect x="84" y="40" width="32" height="26" rx="3"/><path d="M92 40V28h16v12"/>
     <path d="M66 112h68M66 124h68" opacity="0.4"/><path d="M164 52c10-8 10-18 0-26M176 60c14-10 14-26 0-38" class="accent" opacity="0.8"/>`,
    'Line drawing of a perfume bottle',
  ),
  travel: svg(
    `<path d="M10 170L66 82l30 44 24-30 70 74z"/><path d="M52 104l14-22 14 21" opacity="0.5"/>
     <circle cx="150" cy="44" r="16" class="accent"/><path d="M6 182h188" opacity="0.5"/>
     <path d="M30 20l8 8M38 20l-8 8" opacity="0.4"/>`,
    'Line drawing of mountains under a sun',
  ),
}

/** Small analog dial for the hero. Hands are driven from motion.ts. */
export const heroDial = () =>
  `<svg class="dial" viewBox="0 0 200 200" role="img" aria-label="Analog clock showing the current time in India" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
    <circle cx="100" cy="100" r="94"/>${ticks(60, 88, 94)}
    <g class="dial-h"><path d="M100 100V54" stroke-width="4"/></g>
    <g class="dial-m"><path d="M100 100V32" stroke-width="3"/></g>
    <g class="dial-s"><path d="M100 116V22" class="accent" stroke-width="1.6"/></g>
    <circle cx="100" cy="100" r="4" class="accent fill"/>
  </svg>`

const polar = (cx: number, cy: number, rx: number, ry: number, i: number, n: number) => {
  const t = (i / n) * Math.PI * 2 - Math.PI / 2
  return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry] as const
}

/** One gateway in the middle, agents and backend functions around it. */
const agentsVisual = () => {
  const n = 8
  const pts = Array.from({ length: n }, (_, i) => polar(120, 84, 92, 56, i, n))
  return `<svg class="exp-svg" viewBox="0 0 240 168" role="img" aria-label="A central gateway connected to eight agents and backend functions" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
    ${pts.map(([x, y]) => `<path d="M120 84L${x.toFixed(1)} ${y.toFixed(1)}" class="flow" opacity="0.7"/>`).join('')}
    ${pts
      .map(([x, y], i) =>
        i % 3 === 2
          ? `<rect x="${(x - 7).toFixed(1)}" y="${(y - 7).toFixed(1)}" width="14" height="14" rx="2"/>`
          : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"/>${i === 0 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" class="accent fill"/>` : ''}`,
      )
      .join('')}
    <circle cx="120" cy="84" r="19" class="accent"/><circle cx="120" cy="84" r="11" opacity="0.5"/>
    <text x="120" y="88" text-anchor="middle" class="svg-label">GW</text>
  </svg>`
}

/** Voice in, text, route out. */
const voiceVisual = () => {
  const bars = [10, 22, 34, 18, 40, 26, 14, 30, 12]
  return `<svg class="exp-svg" viewBox="0 0 240 168" role="img" aria-label="A sound wave goes into speech recognition and comes out as a metro route" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
    <g class="wave">${bars
      .map((h, i) => `<rect x="${14 + i * 8}" y="${50 - h / 2}" width="3.5" height="${h}" rx="1.5" class="accent fill" style="--i:${i}"/>`)
      .join('')}</g>
    <path d="M92 50h22" class="flow"/><path d="M110 46l5 4-5 4" opacity="0.8"/>
    <rect x="120" y="32" width="54" height="36" rx="4"/><text x="147" y="54" text-anchor="middle" class="svg-label">WHISPER</text>
    <path d="M178 50h18" class="flow"/><path d="M192 46l5 4-5 4" opacity="0.8"/>
    <path d="M204 40h24M204 50h24M204 60h16" opacity="0.5"/>
    <path d="M20 128H92V108H150V128H220" class="accent" stroke-width="1.6"/>
    ${[20, 92, 150, 220].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? (i === 1 ? 128 : 108) : 128}" r="5" class="${i === 3 ? 'accent fill' : ''}" ${i === 3 ? '' : 'style="fill:var(--bg)"'}/>`).join('')}
    <text x="20" y="150" class="svg-label">FROM</text><text x="220" y="150" text-anchor="end" class="svg-label">TO</text>
  </svg>`
}

export const expVisuals: Record<string, { svg: string; caption: string }> = {
  gep: { svg: agentsVisual(), caption: 'One gateway, many agents' },
  kiwimesh: { svg: voiceVisual(), caption: 'Voice in, route out' },
}
