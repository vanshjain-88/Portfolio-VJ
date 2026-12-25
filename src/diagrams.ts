const ink = 'var(--d-panel)'
const bone = 'var(--d-fg)'
const brass = 'var(--d-accent)'
const mute = 'var(--d-mute)'
const line = 'var(--d-line)'

const frame = (inner: string, label: string) => `
<svg class="diagram" viewBox="0 0 800 500" role="img" aria-label="${label}">
  <rect width="800" height="500" fill="${ink}"/>
  ${inner}
</svg>`

const caption = (text: string) =>
  `<text x="36" y="468" fill="${mute}" font-size="13" >${text}</text>`

export const diagrams: Record<string, string> = {
  'kg-rag': frame(
    `
    <text x="36" y="48" fill="${mute}" font-size="13">AMAZON ELECTRONICS  ·  10.8M TRIPLES</text>
    <circle cx="120" cy="250" r="28" fill="none" stroke="${brass}" stroke-width="1.4"/>
    <text x="120" y="255" text-anchor="middle" fill="${bone}" font-size="13">user</text>
    <circle cx="280" cy="150" r="22" fill="none" stroke="${line}" stroke-width="1.2"/>
    <text x="280" y="155" text-anchor="middle" fill="${mute}" font-size="12">brand</text>
    <circle cx="280" cy="350" r="22" fill="none" stroke="${line}" stroke-width="1.2"/>
    <text x="280" y="355" text-anchor="middle" fill="${mute}" font-size="12">category</text>
    <circle cx="460" cy="190" r="22" fill="none" stroke="${line}" stroke-width="1.2"/>
    <text x="460" y="195" text-anchor="middle" fill="${mute}" font-size="12">item</text>
    <circle cx="460" cy="310" r="22" fill="none" stroke="${brass}" stroke-width="1.4"/>
    <text x="460" y="315" text-anchor="middle" fill="${bone}" font-size="12">item</text>
    <circle cx="640" cy="250" r="28" fill="none" stroke="${brass}" stroke-width="1.4"/>
    <text x="640" y="255" text-anchor="middle" fill="${bone}" font-size="13">rank</text>
    <path d="M148 238 L258 162 M148 262 L258 338 M302 150 L438 182 M302 350 L438 318" stroke="${line}" stroke-width="1.2" fill="none"/>
    <path d="M148 250 C 260 250, 340 310, 438 310 S 560 250, 612 250" stroke="${brass}" stroke-width="1.8" fill="none"/>
    <path d="M482 190 L612 238 M482 310 L612 262" stroke="${line}" stroke-width="1.2" fill="none"/>
    <text x="300" y="292" fill="${brass}" font-size="12">reasoning path</text>
    ${caption('KG-RAG  ·  BEAM SEARCH + A*  ·  TRANSE')}
    `,
    'Knowledge graph path from a user through entities to a ranked item',
  ),
  sepsis: frame(
    `
    <text x="36" y="48" fill="${mute}" font-size="13">ICU HOUR  ·  SIX SOFA ORGANS  ·  6 / 12 / 24 H</text>
    ${[
      ['RENAL', 0.54],
      ['CV', 0.49],
      ['COAG', 0.47],
      ['RESP', 0.42],
      ['LIVER', 0.32],
      ['CNS', 0.25],
    ]
      .map(([name, value], i) => {
        const y = 92 + i * 56
        const w = Math.round(Number(value) * 520)
        return `
        <text x="36" y="${y + 6}" fill="${mute}" font-size="13">${name}</text>
        <rect x="120" y="${y - 10}" width="520" height="18" fill="none" stroke="${line}"/>
        <rect x="120" y="${y - 10}" width="${w}" height="18" fill="${i === 0 ? brass : 'var(--d-bar)'}"/>
        <text x="656" y="${y + 5}" fill="${bone}" font-size="13">${Number(value).toFixed(2)}</text>`
      })
      .join('')}
    ${caption('HELD-OUT AUPRC BY ORGAN  ·  LIGHTGBM BASELINE')}
    `,
    'Organ-level AUPRC bars for the sepsis forecasting study',
  ),
  'claim-check': frame(
    `
    <text x="36" y="48" fill="${mute}" font-size="13">CLAIM  ·  CHECK-WORTHY OR NOT  ·  R1–R6</text>
    <rect x="48" y="88" width="704" height="78" fill="none" stroke="${line}"/>
    <text x="68" y="122" fill="${bone}" font-size="18" class="serif">A public claim, extracted from a tweet.</text>
    <text x="68" y="148" fill="${mute}" font-size="13">The model decides if it is worth fact-checking, and why.</text>
    ${['R1 FACT', 'R2 FALSE', 'R3 PUBLIC', 'R4 HARM', 'R5 CHECK', 'R6 GOVT']
      .map((label, i) => {
        const x = 48 + i * 118
        return `
        <rect x="${x}" y="200" width="106" height="86" fill="none" stroke="${i < 4 ? brass : line}"/>
        <text x="${x + 53}" y="248" text-anchor="middle" fill="${bone}" font-size="13">${label}</text>`
      })
      .join('')}
    <text x="48" y="340" fill="${mute}" font-size="13">ENSEMBLE  ·  BERT 0.75  ·  SVM 0.15  ·  NB 0.10</text>
    <rect x="48" y="360" width="540" height="10" fill="${brass}"/>
    <rect x="588" y="360" width="108" height="10" fill="#232A30"/>
    <rect x="696" y="360" width="56" height="10" fill="${line}"/>
    ${caption('ACCURACY 80.74%  ·  MACRO F1 0.7918')}
    `,
    'Claim check-worthiness card with six rationality labels and ensemble weights',
  ),
  'hindi-gpt': frame(
    `
    <text x="36" y="48" fill="${mute}" font-size="13">HINDI GPT  ·  19.7M PARAMETERS  ·  FROM SCRATCH</text>
    <path d="M60 110 C 150 130, 190 280, 270 330 S 430 360, 530 370 S 680 378, 740 382" fill="none" stroke="${brass}" stroke-width="2"/>
    <path d="M60 128 C 160 148, 200 292, 280 338 S 440 366, 540 374 S 690 382, 740 386" fill="none" stroke="${bone}" stroke-width="1.4" opacity="0.7"/>
    <path d="M60 400 H740" stroke="${line}"/>
    <path d="M60 80 V400" stroke="${line}"/>
    <text x="68" y="96" fill="${mute}" font-size="12">loss</text>
    <text x="700" y="424" fill="${mute}" font-size="12">step</text>
    <text x="520" y="88" fill="${brass}" font-size="12">val perplexity 41.50</text>
    ${caption('TRAINING CURVE  ·  5,000 STEPS  ·  BPE 5,000 TOKENS')}
    `,
    'Training curve for the Hindi GPT language model',
  ),
  metro: frame(
    `
    <text x="36" y="48" fill="${mute}" font-size="13">DELHI METRO  ·  VOICE IN  ·  ROUTE OUT</text>
    <path d="M80 160 H720" stroke="#C4B49A" stroke-width="3"/>
    <path d="M80 260 H720" stroke="#7E93A8" stroke-width="3"/>
    <path d="M220 120 V380" stroke="#B08978" stroke-width="3"/>
    <path d="M520 120 V380" stroke="#8AA392" stroke-width="3"/>
    ${[
      [140, 160],
      [220, 160],
      [360, 160],
      [520, 160],
      [660, 160],
      [140, 260],
      [220, 260],
      [360, 260],
      [520, 260],
      [660, 260],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${ink}" stroke="${bone}" stroke-width="1.6"/>`)
      .join('')}
    <circle cx="220" cy="160" r="11" fill="${brass}"/>
    <circle cx="520" cy="260" r="11" fill="${brass}"/>
    <path d="M220 160 H520 V260" stroke="${brass}" stroke-width="2" fill="none" stroke-dasharray="6 5"/>
    <text x="220" y="142" text-anchor="middle" fill="${bone}" font-size="12">FROM</text>
    <text x="520" y="286" text-anchor="middle" fill="${bone}" font-size="12">TO</text>
    <path d="M80 400 C 120 380, 150 420, 190 400 S 250 380, 290 400 S 350 420, 390 400" fill="none" stroke="${brass}" stroke-width="1.6"/>
    <text x="410" y="406" fill="${mute}" font-size="13">WHISPER ASR</text>
    ${caption('VOICE ASSISTANT  ·  STATION MATCHING  ·  OPENTRIPPLANNER')}
    `,
    'Simplified Delhi Metro map with a voice-queried route',
  ),
  wavelet: frame(
    `
    <text x="36" y="48" fill="${mute}" font-size="13">IMAGENET-100  ·  WAVELET TOKENISER  ·  TEST TOP-1</text>
    ${[
      ['RESNET-50', 82.34, false],
      ['DB4 OURS', 74.44, true],
      ['DB2 OURS', 74.16, true],
      ['HAAR OURS', 73.8, true],
      ['DEIT-SMALL', 66.8, false],
    ]
      .map(([name, value, ours], i) => {
        const y = 100 + i * 64
        const w = Math.round((Number(value) / 100) * 500)
        return `
        <text x="36" y="${y + 6}" fill="${mute}" font-size="13">${name}</text>
        <rect x="180" y="${y - 12}" width="${w}" height="22" fill="${ours ? brass : 'var(--d-bar)'}"/>
        <text x="${190 + w}" y="${y + 5}" fill="${bone}" font-size="13">${value}</text>`
      })
      .join('')}
    ${caption('BEST VALIDATION CHECKPOINT  ·  EVALUATED ONCE ON TEST')}
    `,
    'Bar chart of ImageNet-100 test accuracy for wavelet models and baselines',
  ),
  lncrna: frame(
    `
    <text x="36" y="48" fill="${mute}" font-size="13">LNCRNA  ·  DISEASE  ·  ASSOCIATION</text>
    <text x="180" y="120" text-anchor="middle" fill="${mute}" font-size="13">LNCRNA</text>
    <text x="620" y="120" text-anchor="middle" fill="${mute}" font-size="13">DISEASE</text>
    ${[160, 230, 300, 370]
      .map((y) => `<circle cx="180" cy="${y}" r="16" fill="none" stroke="${line}" stroke-dasharray="4 4"/>`)
      .join('')}
    ${[180, 260, 340]
      .map((y) => `<circle cx="620" cy="${y}" r="16" fill="none" stroke="${line}" stroke-dasharray="4 4"/>`)
      .join('')}
    <path d="M196 160 C 340 160, 460 180, 604 180 M196 230 C 360 230, 470 260, 604 260 M196 300 C 350 300, 480 340, 604 340 M196 370 C 380 370, 500 260, 604 260" stroke="${line}" stroke-dasharray="5 6" fill="none"/>
    ${caption('GRAPH ENSEMBLE  ·  GENE RANKING')}
    `,
    'Bipartite graph of lncRNA and disease nodes',
  ),
}
