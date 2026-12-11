'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const partners = [
  { name: 'Microsoft', slug: 'microsoft', color: '#00a4ef', tint: '#eef8ff' },
  { name: 'Whiteklay', slug: 'whiteklay', color: '#095c95', tint: '#edf6fc' },
  { name: 'Starburst', slug: 'starburst', color: '#162333', tint: '#f1f5f9' },
  { name: 'Odoo', slug: 'odoo', color: '#875a7b', tint: '#f8f0f7' },
  { name: 'MinIO', slug: 'minio', color: '#c80c39', tint: '#fff0f4' },
  { name: 'Mozark', slug: 'mozark', color: '#05aec8', tint: '#effbfd' },
  { name: 'Databricks', slug: 'databricks', color: '#ff3621', tint: '#fff4f0' },
  { name: 'Confluent', slug: 'confluent', color: '#102d5e', tint: '#eff3fb' },
  { name: 'Brain System', slug: 'brain-system', color: '#28a745', tint: '#f1faf2' },
  { name: 'Axentec', slug: 'axentec', color: '#ec1375', tint: '#fff2f8' },
]

const wrapIndex = value => ((value % partners.length) + partners.length) % partners.length

export default function TechnicalPartner() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const controllerRef = useRef(null)
  const playheadRef = useRef({ position: 0 })
  const activeRef = useRef(0)
  const pausedRef = useRef(false)
  const swipeRef = useRef(null)
  const lastSwipeRef = useRef(-Infinity)
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const section = sectionRef.current
    const viewport = viewportRef.current
    const cards = [...section.querySelectorAll('[data-partner-card]')]
    const playhead = playheadRef.current
    const media = gsap.matchMedia()
    let resizeFrame

    media.add({ always: 'all', motion: '(prefers-reduced-motion: no-preference)' }, (context) => {
      const motion = context.conditions.motion
      setReducedMotion(!motion)
      let geometry
      let autoTween
      let navigationTween
      let targetPosition = Math.round(playhead.position)
      const flags = { visible: false, keyboardFocus: false }

      function render() {
        if (!geometry) return
        const { radius, offset } = geometry
        cards.forEach((card, index) => {
          const angle = ((index - playhead.position - offset) / partners.length) * Math.PI * 2
          const depth = Math.cos(angle)
          const x = Math.sin(angle) * radius
          const z = depth * radius - radius
          const tilt = -Math.sin(angle) * 55
          card.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${tilt}deg)`
          card.style.opacity = '1'
          card.style.zIndex = String(Math.round((depth + 1) * 50))
          card.style.pointerEvents = depth > 0.1 ? 'auto' : 'none'
        })
        const next = wrapIndex(Math.round(playhead.position))
        if (next !== activeRef.current) {
          activeRef.current = next
          setActiveIndex(next)
        }
        if (!navigationTween?.isActive()) targetPosition = Math.round(playhead.position)
      }

      function resize() {
        const width = viewport.clientWidth
        const cardWidth = cards[0].offsetWidth
        const offset = width / (cardWidth + 28) >= 2.3 ? 0.5 : 0
        geometry = { offset, radius: offset ? Math.max(cardWidth * 2.15, width * 0.6) : cardWidth * 1.8 }
        render()
      }

      function syncPlayback() {
        if (!autoTween) return
        const shouldPlay = motion && flags.visible && !pausedRef.current && !flags.keyboardFocus && !document.hidden && !navigationTween?.isActive()
        if (shouldPlay) autoTween.play()
        else autoTween.pause()
      }

      function createAutoTween() {
        autoTween?.kill()
        if (!motion) return
        autoTween = gsap.to(playhead, {
          position: playhead.position + partners.length,
          duration: 38, repeat: -1, ease: 'none', paused: true, onUpdate: render,
        })
        syncPlayback()
      }

      function goTo(position) {
        autoTween?.kill()
        navigationTween?.kill()
        targetPosition = position
        if (!motion) {
          playhead.position = position
          render()
          return
        }
        navigationTween = gsap.to(playhead, {
          position, duration: 0.8, ease: 'power3.inOut', onUpdate: render,
          onComplete: () => { navigationTween = null; createAutoTween() },
        })
      }

      controllerRef.current = {
        resize,
        syncPlayback,
        step: direction => goTo(targetPosition + direction),
        select: (index) => {
          const current = Math.round(playhead.position)
          let distance = index - wrapIndex(current)
          if (distance > partners.length / 2) distance -= partners.length
          if (distance < -partners.length / 2) distance += partners.length
          goTo(current + distance)
        },
        focus: (value) => { flags.keyboardFocus = value; syncPlayback() },
      }
      resize()
      createAutoTween()

      const visibilityTrigger = ScrollTrigger.create({
        trigger: section, start: 'top bottom', end: 'bottom top',
        onToggle: self => { flags.visible = self.isActive; syncPlayback() },
        onRefresh: self => { flags.visible = self.isActive; syncPlayback() },
      })
      flags.visible = visibilityTrigger.isActive
      syncPlayback()
      document.addEventListener('visibilitychange', syncPlayback)

      if (motion) {
        gsap.from('[data-partner-ui]', {
          y: 22, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 85%', once: true },
        })
        gsap.fromTo('[data-carousel-depth]', { rotationX: 5, y: 28 }, {
          rotationX: -3, y: -20, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        })
        gsap.fromTo('[data-carousel-glow]', { scale: 0.85, opacity: 0.45 }, {
          scale: 1.15, opacity: 0.8, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        })
      }

      return () => {
        autoTween?.kill()
        navigationTween?.kill()
        document.removeEventListener('visibilitychange', syncPlayback)
        controllerRef.current = null
        cards.forEach((card, index) => {
          card.style.transform = 'translate(-50%, -50%)'
          card.style.opacity = index === 0 ? '1' : '0'
          card.style.removeProperty('z-index')
          card.style.pointerEvents = index === 0 ? 'auto' : 'none'
        })
      }
    }, sectionRef)

    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => controllerRef.current?.resize())
    })
    observer.observe(viewport)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(resizeFrame)
      media.revert()
    }
  }, [])

  function togglePause() {
    pausedRef.current = !pausedRef.current
    setPaused(pausedRef.current)
    controllerRef.current?.syncPlayback()
  }

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const actions = {
      ArrowLeft: () => controllerRef.current?.step(-1),
      ArrowRight: () => controllerRef.current?.step(1),
      Home: () => controllerRef.current?.select(0),
      End: () => controllerRef.current?.select(partners.length - 1),
    }
    if (actions[event.key]) { event.preventDefault(); actions[event.key]() }
  }

  function handlePointerUp(event) {
    const start = swipeRef.current
    swipeRef.current = null
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      lastSwipeRef.current = performance.now()
      controllerRef.current?.step(dx < 0 ? 1 : -1)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="technical-partners"
      aria-roledescription="carousel"
      aria-labelledby="technical-partners-title"
      aria-describedby="partner-carousel-instructions"
      onKeyDown={handleKeyDown}
      onFocusCapture={(event) => { if (event.target.matches(':focus-visible')) controllerRef.current?.focus(true) }}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) controllerRef.current?.focus(false) }}
      className="relative isolate overflow-hidden border-t border-[#dce8f1] bg-[#f5f9fc] py-14 text-[#102e4b] sm:py-20 [@media(max-height:540px)]:py-9"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image src="/image/hero-bg.webp" alt="" fill sizes="100vw" className="object-cover opacity-75" />
        <div className="absolute inset-0 bg-white/25" />
        <div data-carousel-glow className="absolute top-[18%] left-1/2 h-[75%] w-[85%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,#c6edff_0%,#e7f5fd_50%,transparent_75%)] blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#92c8e438_1px,transparent_1px)] bg-size-[1.75rem_1.75rem] opacity-35 mask-[linear-gradient(180deg,transparent,black_50%,transparent)]" />
      </div>
      <div className="container mx-auto px-4">
        <div data-partner-ui className="mb-10 flex flex-col gap-6 sm:mb-12 lg:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="min-w-0">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold tracking-[0.18em] text-[#08799f] sm:text-[11px]"><span aria-hidden="true" className="h-px w-8 bg-[#00ADEF]" /> CONNECTED EXPERTISE</p>
            <h2 id="technical-partners-title" className="text-[clamp(2rem,7vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.055em] lg:text-[clamp(2.75rem,4vw,3.75rem)]">Our technical<br /><span className="text-[#00ADEF]">partners.</span></h2>
          </div>
          <div className="max-w-sm lg:pb-1">
            <p className="text-sm leading-7 text-[#627b91] sm:text-base">A connected ecosystem of technology and expertise for your next data, cloud, and AI solution.</p>
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[#d4e7f3] bg-white/80 px-3.5 py-2 text-xs font-medium text-[#3b647d]"><span aria-hidden="true" className="size-1.5 rounded-full bg-[#00ADEF]" /> {partners.length} partners. Greater possibilities.</p>
          </div>
        </div>
        <p id="partner-carousel-instructions" className="sr-only">The logos rotate automatically. Use the pause button to stop rotation. Use the previous and next buttons, left and right arrow keys, or swipe to browse the partners.</p>

        <div
          ref={viewportRef}
          id="partner-carousel-viewport"
          data-partner-viewport
          onPointerDown={(event) => { if (event.pointerType !== 'mouse') swipeRef.current = { x: event.clientX, y: event.clientY } }}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { swipeRef.current = null }}
          className="@container relative h-80 w-full touch-pan-y overflow-hidden rounded-xl sm:h-96 lg:h-[28rem] [@media(max-height:540px)]:h-64"
        >
          <div className="absolute inset-0 perspective-[1200px]">
            <div data-carousel-depth className="absolute inset-0 transform-3d">
              {partners.map((partner, index) => (
                <div
                  key={partner.slug}
                  data-partner-card
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${partners.length}: ${partner.name}`}
                  aria-hidden={index !== activeIndex}
                  className="absolute top-1/2 left-1/2 h-[clamp(15rem,39cqw,25rem)] w-[clamp(12rem,31cqw,20rem)] will-change-transform motion-reduce:will-change-auto [@media(max-height:540px)]:h-52 [@media(max-height:540px)]:w-40"
                  style={{ '--partner-accent': partner.color, '--partner-tint': partner.tint, transform: 'translate(-50%, -50%)', opacity: index === 0 ? 1 : 0, pointerEvents: index === 0 ? 'auto' : 'none' }}
                >
                  <button
                    type="button"
                    tabIndex={index === activeIndex ? 0 : -1}
                    aria-label={`Show ${partner.name}`}
                    aria-pressed={index === activeIndex}
                    onClick={() => { if (performance.now() - lastSwipeRef.current > 300) controllerRef.current?.select(index) }}
                    className={`relative flex size-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border bg-white p-4 text-left text-[#14202d] shadow-[0_18px_45px_#194c731f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ADEF] sm:p-5 lg:p-6 ${index === activeIndex ? 'border-[#00ADEF]/65' : 'border-[#dce8f1]'}`}
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-br from-[var(--partner-tint)] via-white to-[var(--partner-tint)]" />
                    <span aria-hidden="true" className="relative flex items-center justify-between text-[8px] font-medium tracking-widest text-[#62717c] sm:text-[9px]"><span>TECHNOLOGY PARTNER</span><span>{String(index + 1).padStart(2, '0')}</span></span>
                    <span className="relative my-4 block h-[36%] w-full">
                      <Image src={`/image/partners/${partner.slug}.webp`} alt={`${partner.name} logo`} fill sizes="(max-width: 639px) 180px, (max-width: 1023px) 220px, 280px" className="object-contain" />
                    </span>
                    <span aria-hidden="true" className="relative block border-t border-[#dce5e9] pt-4"><span className="block text-lg leading-tight font-semibold tracking-tight sm:text-xl">{partner.name}</span><span className="mt-2 block h-0.5 w-8 rounded-full bg-[var(--partner-accent)]" /></span>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-40 w-4 bg-linear-to-r from-[#f5f9fc] to-transparent sm:w-8" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-40 w-4 bg-linear-to-l from-[#f5f9fc] to-transparent sm:w-8" />
        </div>

        <div data-partner-ui className="mt-5 flex items-center justify-center gap-3 sm:mt-7">
          <button type="button" aria-label={`Previous partner, currently ${partners[activeIndex].name}`} aria-controls="partner-carousel-viewport" onClick={() => controllerRef.current?.step(-1)} className="grid min-h-11 w-[4.25rem] cursor-pointer place-items-center rounded-full bg-[#00ADEF] text-white shadow-[0_5px_16px_#00adef26] transition-colors hover:bg-[#007EA7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#175088] motion-reduce:transition-none">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12H4m6-6-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label={`Next partner, currently ${partners[activeIndex].name}`} aria-controls="partner-carousel-viewport" onClick={() => controllerRef.current?.step(1)} className="grid min-h-11 w-[4.25rem] cursor-pointer place-items-center rounded-full bg-[#00ADEF] text-white shadow-[0_5px_16px_#00adef26] transition-colors hover:bg-[#007EA7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#175088] motion-reduce:transition-none">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
          </button>
          <button type="button" onClick={togglePause} disabled={reducedMotion} aria-label={reducedMotion ? 'Automatic rotation disabled for reduced motion' : paused ? 'Resume automatic logo rotation' : 'Pause automatic logo rotation'} aria-pressed={paused || reducedMotion} className="ml-1 grid size-11 cursor-pointer place-items-center rounded-full border border-[#cfe2ef] bg-white/90 text-[#175088] transition-colors hover:bg-[#e1f4fc] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#175088] disabled:cursor-default disabled:opacity-40">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">{paused || reducedMotion ? <path d="m8 5 12 7-12 7z" /> : <path d="M6 5h4v14H6zm8 0h4v14h-4z" />}</svg>
          </button>
        </div>
        <p data-partner-ui data-partner-status aria-live={paused || reducedMotion ? 'polite' : 'off'} aria-atomic="true" className="mt-4 text-center text-sm leading-relaxed text-[#456a84]"><span className="mr-3 font-mono text-[11px] text-[#7895aa]">{String(activeIndex + 1).padStart(2, '0')} / {partners.length}</span>{partners[activeIndex].name}</p>
      </div>
    </section>
  )
}
