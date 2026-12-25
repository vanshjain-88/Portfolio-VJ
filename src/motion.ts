import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

let activeLenis: Lenis | null = null
window.addEventListener('vj:lock', (e) => {
  if (!activeLenis) return
  if ((e as CustomEvent<boolean>).detail) activeLenis.stop()
  else activeLenis.start()
})

let clockStarted = false

function startClock(smooth: boolean) {
  if (clockStarted) return
  clockStarted = true
  const clock = document.querySelector('.clock')
  const hh = document.querySelector<SVGGElement>('.dial-h')
  const mm = document.querySelector<SVGGElement>('.dial-m')
  const ss = document.querySelector<SVGGElement>('.dial-s')
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  const rot = (el: SVGGElement | null, deg: number) => el?.setAttribute('transform', `rotate(${deg} 100 100)`)

  const tick = () => {
    const now = new Date()
    if (clock) clock.textContent = `Gurgaon · ${fmt.format(now)} IST`
    // Derive IST wall time from UTC so the dial matches the label wherever the visitor is.
    const ist = new Date(now.getTime() + 5.5 * 3600_000)
    const ms = ist.getUTCMilliseconds()
    const s = ist.getUTCSeconds() + (smooth ? ms / 1000 : 0)
    const m = ist.getUTCMinutes() + s / 60
    const h = (ist.getUTCHours() % 12) + m / 60
    rot(ss, s * 6)
    rot(mm, m * 6)
    rot(hh, h * 30)
  }

  tick()
  if (smooth) {
    const loop = () => {
      tick()
      requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  } else {
    window.setInterval(tick, 1000)
  }
}

function setupMenu(lenis?: Lenis) {
  const button = document.querySelector<HTMLButtonElement>('.menu-btn')
  const panel = document.querySelector<HTMLElement>('.menu-panel')
  if (!button || !panel) return

  const links = panel.querySelectorAll('a')

  const open = () => {
    panel.hidden = false
    panel.classList.add('is-open')
    document.querySelector('main')?.setAttribute('inert', '')
    document.querySelector('.site-footer')?.setAttribute('inert', '')
    links[0]?.focus()
    button.setAttribute('aria-expanded', 'true')
    button.textContent = 'Close'
    lenis?.stop()
    gsap.to(panel, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power4.inOut' })
    gsap.fromTo(links, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.5, delay: 0.15 })
  }

  const close = () => {
    button.setAttribute('aria-expanded', 'false')
    button.textContent = 'Menu'
    panel.classList.remove('is-open')
    document.querySelector('main')?.removeAttribute('inert')
    document.querySelector('.site-footer')?.removeAttribute('inert')
    button.focus()
    lenis?.start()
    gsap.to(panel, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.6,
      ease: 'power4.inOut',
      onComplete: () => {
        panel.hidden = true
      },
    })
  }

  button.addEventListener('click', () => {
    if (panel.classList.contains('is-open')) close()
    else open()
  })

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href')
      if (!href?.startsWith('#')) return
      event.preventDefault()
      close()
      const target = document.querySelector(href)
      if (!target) return
      if (lenis) lenis.scrollTo(target as HTMLElement, { offset: 0 })
      else target.scrollIntoView()
    })
  })

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel.classList.contains('is-open')) close()
  })
}

export function playMotion() {
  const mm = gsap.matchMedia()

  mm.add(
    {
      reduceMotion: '(prefers-reduced-motion: reduce)',
      allowMotion: '(prefers-reduced-motion: no-preference)',
    },
    (context) => {
      const reduceMotion = Boolean(context.conditions?.reduceMotion)
      const preloader = document.querySelector<HTMLElement>('.preloader')
      startClock(!reduceMotion)

      if (reduceMotion) {
        preloader?.remove()
        document.body.classList.remove('is-loading')
        setupMenu()
        return
      }

      const lenis = new Lenis({ autoRaf: false, prevent: (node) => node.closest('dialog') !== null })
      activeLenis = lenis
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000)
      })
      gsap.ticker.lagSmoothing(0)

      setupMenu(lenis)

      const split = SplitText.create('.hero-name span', {
        type: 'chars',
        mask: 'chars',
      })
      // The mask clips overflow; give descenders (the J of JAIN) room, and drop the masks when the intro ends.
      gsap.set(split.masks, { paddingBottom: '0.3em', marginBottom: '-0.3em' })

      gsap.set('.hero-name', { autoAlpha: 0 })
      gsap.set('.hero-meta', { autoAlpha: 1, y: 16 })

      const intro = gsap.timeline({
        defaults: { ease: 'power4.out' },
        onComplete: () => {
          document.body.classList.remove('is-loading')
          preloader?.remove()
          split.revert()
          gsap.set('.hero-name, .hero-meta', { autoAlpha: 1, y: 0 })
          ScrollTrigger.refresh()
        },
      })

      intro
        .from('.preloader-mark', { y: 80, autoAlpha: 0, duration: 0.7 })
        .to('.preloader-mark', { y: -40, autoAlpha: 0, duration: 0.55, delay: 0.35 })
        .to('.preloader', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.2')
        .set('.hero-name', { autoAlpha: 1 })
        .from(split.chars, { yPercent: 120, duration: 1.05, stagger: 0.035 }, '-=0.55')
        .to('.hero-meta', { y: 0, duration: 0.6 }, '-=0.45')

      gsap.to('.progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'max',
          scrub: true,
        },
      })

      gsap.to('.hero-name', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.from('.manifesto span', {
        yPercent: 100,
        autoAlpha: 0,
        duration: 0.55,
        stagger: 0.045,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.about', start: 'top 70%' },
      })

      gsap.from('.about-art', { y: 40, autoAlpha: 0, duration: 1, scrollTrigger: { trigger: '.about', start: 'top 75%' } })

      gsap.from('.stats div', {
        y: 40,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.7,
        scrollTrigger: { trigger: '.stats', start: 'top 80%' },
      })

      gsap.utils.toArray<HTMLElement>('.section-head .label, .section-lead, .work-item, .row-card, .skills > div, .beyond-card, .practice li').forEach((el) => {
        gsap.from(el, {
          y: 50,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      // Headings: letters rise out of a mask.
      const headingSplits: SplitText[] = []
      gsap.utils.toArray<HTMLElement>('.section h2, .giant').forEach((h) => {
        const sp = SplitText.create(h, { type: 'chars', mask: 'chars' })
        headingSplits.push(sp)
        gsap.set(sp.masks, { paddingBottom: '0.15em', marginBottom: '-0.15em' })
        gsap.from(sp.chars, {
          yPercent: 115,
          duration: 0.9,
          stagger: 0.03,
          ease: 'power4.out',
          scrollTrigger: { trigger: h, start: 'top 88%' },
        })
      })

      // Numbers count up.
      gsap.utils.toArray<HTMLElement>('.stats strong').forEach((el) => {
        const finalText = el.textContent ?? ''
        const m = /^([\d.,]+)(.*)$/.exec(finalText)
        if (!m) return
        const target = parseFloat(m[1].replace(/,/g, ''))
        const decimals = (m[1].split('.')[1] ?? '').length
        const fmt = (v: number) => v.toFixed(decimals) + m[2]
        const o = { v: 0 }
        el.textContent = fmt(0)
        gsap.to(o, {
          v: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => {
            el.textContent = fmt(o.v)
          },
          onComplete: () => {
            el.textContent = finalText
          },
        })
      })

      // Line drawings trace themselves in; bars grow from the left.
      const drawIn = (root: Element) => {
        const shapes = Array.from(root.querySelectorAll<SVGGeometryElement>('path, circle, line, polyline')).filter(
          (sh) => !sh.hasAttribute('stroke-dasharray') && !sh.classList.contains('fill') && typeof sh.getTotalLength === 'function',
        )
        shapes.forEach((sh) => {
          const len = sh.getTotalLength()
          if (!len) return
          sh.style.strokeDasharray = `${len}`
          sh.style.strokeDashoffset = `${len}`
        })
        gsap.to(shapes, {
          strokeDashoffset: 0,
          duration: 1.5,
          stagger: 0.02,
          ease: 'power2.inOut',
          clearProps: 'strokeDasharray,strokeDashoffset',
          scrollTrigger: { trigger: root, start: 'top 85%', once: true },
        })
        const bars = root.querySelectorAll('rect[fill="var(--d-accent)"], rect[fill="var(--d-bar)"]')
        if (bars.length) {
          gsap.from(bars, {
            scaleX: 0,
            transformOrigin: '0% 50%',
            transformBox: 'fill-box',
            duration: 1,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: { trigger: root, start: 'top 85%', once: true },
          })
        }
      }
      document.querySelectorAll('.work-item .diagram-wrap, .beyond-art, .about-art, .exp-visual').forEach(drawIn)

      // Rules between rows draw from the left.
      gsap.utils.toArray<HTMLElement>('.row-card').forEach((el) => {
        gsap.fromTo(
          el,
          { '--p': 0 },
          { '--p': 1, duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 90%' } },
        )
      })

      return () => {
        split.revert()
        headingSplits.forEach((sp) => sp.revert())
        activeLenis = null
        lenis.destroy()
      }
    },
  )
}
