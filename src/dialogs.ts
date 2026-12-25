import gsap from 'gsap'
import { content } from './content'
import { diagrams } from './diagrams'
import type { WorkItem } from './types'

type Route = { kind: 'work' | 'research' | 'education'; id: string }

const dialog = document.createElement('dialog')
dialog.className = 'sheet'
dialog.setAttribute('aria-labelledby', 'sheet-title')
document.body.appendChild(dialog)

let current: Route | null = null
let lastFocus: HTMLElement | null = null

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const pad = (n: number) => String(n).padStart(2, '0')

const listFor = (kind: 'work' | 'research') => (kind === 'work' ? content.work : content.research)

const studyHtml = (kind: 'work' | 'research', item: WorkItem) => {
  const list = listFor(kind)
  const index = list.indexOf(item)
  const next = list[(index + 1) % list.length]
  const { study } = item
  const links = item.links
    .map((l) => `<a href="${l.href}" target="_blank" rel="noreferrer">${l.label}<span aria-hidden="true"> ↗</span></a>`)
    .join('')
  return `
    <div class="sheet-inner">
      <p class="label sheet-reveal"><span>${pad(index + 1)}</span><span>${kind === 'work' ? 'Work' : 'Research'}</span>${item.year !== 'Research' ? `<span>${item.year}</span>` : ''}</p>
      <h2 id="sheet-title" class="sheet-title sheet-reveal">${item.title}</h2>
      <p class="sheet-lead sheet-reveal">${study.overview}</p>
      ${
        study.metrics
          ? `<dl class="metrics sheet-reveal">${study.metrics
              .map((m) => `<div><dt>${m.label}</dt><dd>${m.value}</dd></div>`)
              .join('')}</dl>`
          : ''
      }
      <figure class="sheet-figure sheet-reveal"><div class="diagram-wrap">${diagrams[item.id] ?? ''}</div></figure>
      ${study.sections
        .map(
          (sec) => `
        <section class="sheet-section sheet-reveal">
          <h3 class="label">${sec.heading}</h3>
          <div>
            ${sec.body ? `<p>${sec.body}</p>` : ''}
            ${sec.points ? `<ul>${sec.points.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}
          </div>
        </section>`,
        )
        .join('')}
      ${
        study.figures
          ? study.figures
              .map(
                (f) => `
        <figure class="sheet-photo sheet-reveal">
          <img src="${f.src}" alt="${f.alt}" loading="lazy" />
          <figcaption class="label">${f.caption}</figcaption>
        </figure>`,
              )
              .join('')
          : ''
      }
      <section class="sheet-section sheet-reveal">
        <h3 class="label">Stack</h3>
        <div><ul class="tags">${item.tags.map((t) => `<li>${t}</li>`).join('')}</ul>${links ? `<div class="links">${links}</div>` : ''}</div>
      </section>
      <a class="sheet-next sheet-reveal" href="#${kind}/${next.id}">
        <span class="label">Next ${kind === 'work' ? 'project' : 'study'}</span>
        <span class="sheet-next-title">${next.title} <span aria-hidden="true">→</span></span>
      </a>
    </div>`
}

const educationHtml = (id: string) => {
  const edu = content.education.find((e) => e.id === id)
  if (!edu?.detail) return ''
  const { courses, achievements, roles } = edu.detail
  return `
    <div class="sheet-inner">
      <p class="label sheet-reveal"><span>Education</span><span>${edu.period ?? ''}</span></p>
      <h2 id="sheet-title" class="sheet-title sheet-reveal">${edu.school}</h2>
      <p class="sheet-lead sheet-reveal">${edu.program}</p>
      <section class="sheet-section sheet-reveal">
        <h3 class="label">Coursework</h3>
        <div>
          <ul class="grade-list">${courses
            .map((c) => `<li><span class="grade">${c.grade}</span>${c.name}${c.tag ? `<span class="label top">${c.tag}</span>` : ''}</li>`)
            .join('')}</ul>
        </div>
      </section>
      <section class="sheet-section sheet-reveal">
        <h3 class="label">Achievements</h3>
        <ul class="achievements">
          ${achievements
            .map((a) => `<li><p class="timeline-title">${a.title}</p>${a.detail ? `<p class="note">${a.detail}</p>` : ''}</li>`)
            .join('')}
        </ul>
      </section>
      <section class="sheet-section sheet-reveal">
        <h3 class="label">Roles and responsibilities</h3>
        <ol class="timeline">
          ${roles
            .map(
              (r) => `<li><p class="label">${r.period}</p><p class="timeline-title">${r.title}</p>${r.org ? `<p class="note">${r.org}</p>` : ''}</li>`,
            )
            .join('')}
        </ol>
      </section>
    </div>`
}

const parse = (hash: string): Route | null => {
  const m = /^#(work|research|education)\/([\w-]+)$/.exec(hash)
  if (!m) return null
  const kind = m[1] as Route['kind']
  const id = m[2]
  const exists =
    kind === 'education'
      ? content.education.some((e) => e.id === id && e.detail)
      : listFor(kind).some((i) => i.id === id)
  return exists ? { kind, id } : null
}

const lock = (on: boolean) => {
  document.documentElement.style.overflow = on ? 'hidden' : ''
  window.dispatchEvent(new CustomEvent('vj:lock', { detail: on }))
}

let origin = { x: '100%', y: '0%' }

const render = (route: Route) => {
  dialog.innerHTML = `
    <button class="sheet-close" type="button" aria-label="Close">Close <span aria-hidden="true">✕</span></button>
    ${
      route.kind === 'education'
        ? educationHtml(route.id)
        : studyHtml(route.kind, listFor(route.kind).find((i) => i.id === route.id) as WorkItem)
    }`
  dialog.querySelector('.sheet-close')?.addEventListener('click', () => close())
  dialog.scrollTop = 0
}

const open = (route: Route) => {
  const same = current && current.kind === route.kind && current.id === route.id
  if (same) return
  const wasOpen = dialog.open
  current = route
  render(route)
  if (!wasOpen) {
    lastFocus = document.activeElement as HTMLElement | null
    dialog.showModal()
    lock(true)
    if (reduced()) {
      gsap.set(dialog, { clipPath: 'none' })
    } else {
      gsap.fromTo(
        dialog,
        { clipPath: `circle(0% at ${origin.x} ${origin.y})` },
        { clipPath: `circle(150% at ${origin.x} ${origin.y})`, duration: 0.9, ease: 'power3.inOut' },
      )
    }
  }
  if (!reduced()) {
    gsap.from(dialog.querySelectorAll('.sheet-reveal'), {
      y: 36,
      autoAlpha: 0,
      duration: 0.7,
      stagger: 0.06,
      delay: wasOpen ? 0 : 0.35,
      ease: 'power3.out',
    })
  }
  dialog.querySelector<HTMLElement>('.sheet-close')?.focus({ preventScroll: true })
}

const sectionHash = () => (current?.kind === 'education' ? '#education' : `#${current?.kind ?? ''}`)

function close(fromHash = false) {
  if (!dialog.open) return
  const finish = () => {
    dialog.close()
    lock(false)
    lastFocus?.focus({ preventScroll: true })
  }
  const back = sectionHash()
  current = null
  if (!fromHash) history.replaceState(null, '', back)
  if (reduced()) finish()
  else
    gsap.to(dialog, {
      clipPath: `circle(0% at ${origin.x} ${origin.y})`,
      duration: 0.6,
      ease: 'power3.inOut',
      onComplete: finish,
    })
}

export function setupDialogs() {
  const route = () => {
    const r = parse(location.hash)
    if (r) open(r)
    else close(true)
  }

  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#work/"], a[href^="#research/"], a[href^="#education/"]')
    if (!a) return
    const rect = a.getBoundingClientRect()
    origin = {
      x: `${Math.round(((rect.left + rect.width / 2) / window.innerWidth) * 100)}%`,
      y: `${Math.round(((rect.top + rect.height / 2) / window.innerHeight) * 100)}%`,
    }
  })

  dialog.addEventListener('cancel', (e) => {
    e.preventDefault()
    close()
  })
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close()
  })
  window.addEventListener('hashchange', route)
  route()
}
