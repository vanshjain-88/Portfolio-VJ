import './style.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/inter-tight/wght.css'
import '@fontsource/ibm-plex-mono/400.css'
import { content } from './content'
import { diagrams } from './diagrams'
import { expVisuals, heroDial, helixToGraph, motifs } from './motifs'
import { setupDialogs } from './dialogs'
import { playMotion } from './motion'
import type { WorkItem } from './types'

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('Missing #app root')

const pad = (n: number) => String(n).padStart(2, '0')

const workCard = (kind: 'work' | 'research', offset: number) => (item: WorkItem, index: number) => {
  index += offset
  const links = item.links
    .map((l) => `<a href="${l.href}" target="_blank" rel="noreferrer">${l.label}<span aria-hidden="true"> ↗</span></a>`)
    .join('')
  return `
    <article class="work-item" id="${item.id}">
      <div class="work-copy">
        <p class="label"><span>${pad(index + 1)}</span><span>${item.year}</span></p>
        <h3><a class="work-link" href="#${kind}/${item.id}">${item.title}</a></h3>
        <p class="lead">${item.summary}</p>
        <p>${item.detail}</p>
        <ul class="tags">${item.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
        <div class="links"><span class="open" aria-hidden="true">Open case study →</span>${links}</div>
      </div>
      <figure class="figure">
        <div class="diagram-wrap">${diagrams[item.id] ?? ''}</div>
        <figcaption class="label">Fig. ${pad(index + 1)}</figcaption>
      </figure>
    </article>`
}

const heading = (num: string, title: string, lead: string) => `
  <header class="section-head">
    <p class="label"><span>${num}</span><span>/ 08</span></p>
    <h2>${title}</h2>
    <p class="section-lead">${lead}</p>
  </header>`

app.innerHTML = `
  <div class="preloader" aria-hidden="true"></div>
  <div class="pl-letters" aria-hidden="true"><span class="pl-letter">V</span><span class="pl-letter">J</span></div>
  <div class="grain" aria-hidden="true"></div>
  <div class="progress" aria-hidden="true"></div>
  <header class="site-header">
    <a class="brand" href="#top" aria-label="Vansh Jain, back to top">VJ</a>
    <div class="header-actions">
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    </div>
  </header>
  <nav class="menu-panel" id="menu" aria-label="Sections" hidden>
    ${[
      ['about', 'About'],
      ['work', 'Work'],
      ['research', 'Research'],
      ['experience', 'Experience'],
      ['education', 'Education'],
      ['skills', 'Skills'],
      ['beyond', 'Beyond work'],
      ['contact', 'Contact'],
    ]
      .map(([id, name], i) => `<a href="#${id}"><span class="label">${pad(i + 1)}</span>${name}</a>`)
      .join('')}
  </nav>
  <main id="main">
    <section class="hero" id="top">
      <p class="label hero-label"><span>Portfolio</span><span>${new Date().getFullYear()}</span></p>
      <h1 class="hero-name">
        <span class="first">VANSH</span>
        <span class="last">JAIN</span>
      </h1>
      <div class="hero-meta">
        <p class="hero-role">${content.role}<br /><span>IIIT Delhi, ${(content.education[0]?.period ?? '').split(' – ')[1]}</span></p>
        <div class="hero-time">
          ${heroDial()}
          <p class="label clock">${content.location}</p>
        </div>
        <p class="label scroll-cue">Scroll<span aria-hidden="true"> ↓</span></p>
      </div>
    </section>

    <section class="about" id="about">
      <div class="about-art">
        ${helixToGraph()}
        <img class="portrait" src="./media/portrait.jpg" alt="Portrait of Vansh Jain" width="800" height="1000" onerror="this.remove()" />
      </div>
      <div class="about-copy">
        <p class="label"><span>01</span><span>/ 08</span></p>
        <h2 class="manifesto" aria-label="${content.manifesto.join(' ')}">
          ${content.manifesto.map((l) => `<span aria-hidden="true">${l}</span>`).join('')}
        </h2>
      </div>
    </section>

    <div class="topics">
      <p class="sr-only">Topics I work in: ${content.topics.join(', ')}.</p>
      <div class="topics-track" aria-hidden="true">
        ${[...content.topics, ...content.topics].map((t) => `<span>${t}</span>`).join('')}
      </div>
    </div>

    <section class="stats" aria-label="Selected numbers">
      ${content.stats.map((s) => `<div><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}
    </section>

    <section class="section" id="work">
      ${heading('02', 'Work', 'Selected projects. Open any of them for the full write-up.')}
      <div class="work-list">${content.work.map(workCard('work', 0)).join('')}</div>
    </section>

    <section class="section" id="research">
      ${heading('03', 'Research', 'Questions at the edge of machine learning and biology. Each one opens as a write-up.')}
      <div class="work-list">${content.research.map(workCard('research', content.work.length)).join('')}</div>
    </section>

    <section class="section" id="experience">
      ${heading('04', 'Experience', 'Two internships.')}
      ${content.experience
        .map(
          (job) => `
        <article class="row-card" id="${job.id}">
          <div><h3>${job.href ? `<a href="${job.href}" target="_blank" rel="noreferrer">${job.org}</a>` : job.org}</h3><p class="label">${job.period}</p></div>
          <div class="exp-body">
            <div>
              <p class="lead">${job.role}</p>
              <ul>${job.points.map((p) => `<li>${p}</li>`).join('')}</ul>
              ${job.link ? `<div class="links"><a class="open" href="${job.link.href}">${job.link.label}<span aria-hidden="true"> →</span></a></div>` : ''}
            </div>
            ${
              expVisuals[job.id]
                ? `<figure class="exp-visual">${expVisuals[job.id].svg}<figcaption class="label">${expVisuals[job.id].caption}</figcaption></figure>`
                : ''
            }
          </div>
        </article>`,
        )
        .join('')}
    </section>

    <section class="section" id="education">
      ${heading('05', 'Education', 'Where I studied.')}
      ${content.education
        .map(
          (e) => `
        <article class="row-card">
          <div><h3>${e.school}</h3>${e.period ? `<p class="label">${e.period}</p>` : ''}</div>
          <div>
            <p class="lead">${e.program}</p>
            ${e.note ? `<p class="edu-note">${e.note}</p>` : ''}
            ${e.detail ? `<div class="links"><a class="open" href="#education/${e.id}">Grades, roles and research<span aria-hidden="true"> →</span></a></div>` : ''}
          </div>
        </article>`,
        )
        .join('')}
    </section>

    <section class="section" id="skills">
      ${heading('06', 'Skills', 'What I reach for.')}
      <div class="skills">
        ${content.skills
          .map((g) => `<div><h3 class="label">${g.group}</h3><ul>${g.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`)
          .join('')}
      </div>
    </section>

    <section class="section" id="beyond">
      ${heading('07', 'Beyond work', 'Mechanical things, scents, and places.')}
      <div class="beyond-grid">
        ${content.beyond
          .map(
            (b) => `
          <article class="beyond-card">
            <div class="beyond-art">${motifs[b.id] ?? ''}</div>
            <p class="label">${b.kicker}</p>
            <h3>${b.title}</h3>
            <p>${b.detail}</p>
          </article>`,
          )
          .join('')}
      </div>
    </section>

    <section class="section contact-block" id="contact">
      <p class="label"><span>08</span><span>/ 08</span></p>
      <h2 class="giant">WRITE<br />TO ME</h2>
      <p class="section-lead">Always up for an interesting conversation.</p>
      <p><a class="mail" href="mailto:${content.email}" data-copy="${content.email}" aria-live="polite">${content.email}</a></p>
      <div class="links">
        <a href="${content.github}" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="${content.linkedin}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href="${content.resume}" target="_blank" rel="noreferrer">Resume ↗</a>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <span>© ${new Date().getFullYear()} ${content.name}</span>
    <span class="label">${content.location}, India</span>
  </footer>
`

// Copy email on click, keep mailto as the fallback.
document.querySelector<HTMLAnchorElement>('.mail')?.addEventListener('click', (e) => {
  const el = e.currentTarget as HTMLAnchorElement
  if (!navigator.clipboard) return
  e.preventDefault()
  navigator.clipboard.writeText(el.dataset.copy ?? '').then(
    () => {
      el.textContent = 'Copied to clipboard'
      window.setTimeout(() => (el.textContent = el.dataset.copy ?? ''), 1600)
    },
    () => (window.location.href = el.href),
  )
})

setupDialogs()
document.body.classList.add('is-loading')
playMotion()
