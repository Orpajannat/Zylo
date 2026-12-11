'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const stats = [
  { value: 10, label: 'Projects delivered' },
  { value: 10, label: 'Happy clients' },
  { value: 2, label: 'Years of experience' },
]
const fields = [
  { name: 'name', label: 'Your name', type: 'text', placeholder: 'Full name', autoComplete: 'name', required: true },
  { name: 'email', label: 'Work email', type: 'email', placeholder: 'you@company.com', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', placeholder: '+880', autoComplete: 'tel', required: false },
]
const particles = [[12, 23], [38, 71], [54, 16], [68, 83], [87, 27], [91, 68], [46, 42], [73, 12]]

function Arrow({ diagonal = false }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h16m-6-6 6 6-6 6'} />
    </svg>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const section = sectionRef.current
    const header = document.querySelector('header')
    let headerHeight = 0
    let refreshFrame
    function updateHeaderHeight() {
      const height = Math.ceil(header?.getBoundingClientRect().height || 0)
      if (height === headerHeight) return
      headerHeight = height
      section.style.setProperty('--hero-header-height', `${height}px`)
      cancelAnimationFrame(refreshFrame)
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    updateHeaderHeight()
    const observer = new ResizeObserver(updateHeaderHeight)
    if (header) observer.observe(header)
    const media = gsap.matchMedia()
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 1280px) and (min-height: 860px) and (pointer: fine)',
      pointer: '(pointer: fine)',
    }, (context) => {
      if (!context.conditions.motion) return
      const { desktop, pointer } = context.conditions
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-scene-enter]', { scale: 1.18, opacity: 0, duration: 1.8 }, 0)
        .from('[data-eyebrow]', { y: 20, opacity: 0, duration: 0.8 }, 0.15)
        .from('[data-title-line]', { yPercent: 115, rotationX: 16, duration: 1.2, stagger: 0.16 }, 0.25)
        .from('[data-intro]', { y: 24, opacity: 0, duration: 0.9 }, 0.6)
        .from('[data-action]', { y: 28, opacity: 0, scale: 0.94, duration: 0.8, stagger: 0.12 }, 0.8)
        .from('[data-card-enter]', { x: 70, rotation: 5, opacity: 0, duration: 1.1, stagger: 0.2 }, 0.75)
        .from('[data-stat]', { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, 1)
      gsap.to('[data-orbit]', { rotation: 360, duration: 55, repeat: -1, ease: 'none' })
      gsap.to('[data-float]', { y: -14, duration: 3.2, stagger: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('[data-particle]', { y: -35, x: 16, opacity: 0.2, duration: 3.8, stagger: 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('[data-scroll-dot]', { y: 8, opacity: 0.3, duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      section.querySelectorAll('[data-hero-count]').forEach((counter) => {
        gsap.fromTo(counter, { textContent: 0 }, {
          textContent: Number(counter.dataset.heroCount), snap: { textContent: 1 }, duration: 2, ease: 'power2.out',
          scrollTrigger: { trigger: counter, start: 'top 95%', once: true },
        })
      })
      if (desktop) {
        gsap.set('[data-scroll-story]', { y: 55, autoAlpha: 0 })
        gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            id: 'hero-scene', trigger: stageRef.current,
            start: () => `top top+=${headerHeight}`,
            end: () => `+=${Math.round(window.innerHeight * 1.05)}`,
            pin: true, scrub: 1.1, anticipatePin: 1, invalidateOnRefresh: true,
          },
        })
          .to('[data-scene-parallax]', { scale: 1.16, xPercent: -6, yPercent: 3, duration: 1 }, 0)
          .to('[data-copy-parallax]', { y: -26, duration: 1 }, 0)
          .to('[data-title-parallax]', { scale: 0.94, transformOrigin: 'left center', duration: 1 }, 0)
          .to('[data-data-card]', { y: -85, autoAlpha: 0, stagger: 0.08, duration: 0.45 }, 0.08)
          .to('[data-scroll-story]', { y: 0, autoAlpha: 1, duration: 0.5 }, 0.45)
          .fromTo('[data-scroll-progress]', { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
      } else {
        gsap.fromTo('[data-scene-parallax]', { yPercent: -3 }, {
          yPercent: 9, ease: 'none',
          scrollTrigger: { trigger: stageRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
      }
      gsap.from('[data-contact-reveal]', {
        y: 45, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '#contact-form', start: 'top 86%', once: true },
      })
      let moveScene
      let resetScene
      if (desktop && pointer) {
        const scene = section.querySelector('[data-scene-pointer]')
        const moveX = gsap.quickTo(scene, 'x', { duration: 1, ease: 'power3.out' })
        const moveY = gsap.quickTo(scene, 'y', { duration: 1, ease: 'power3.out' })
        moveScene = (event) => {
          const bounds = stageRef.current.getBoundingClientRect()
          moveX(((event.clientX - bounds.left) / bounds.width - 0.5) * 24)
          moveY(((event.clientY - bounds.top) / bounds.height - 0.5) * 18)
        }
        resetScene = () => { moveX(0); moveY(0) }
        stageRef.current.addEventListener('pointermove', moveScene)
        stageRef.current.addEventListener('pointerleave', resetScene)
      }
      const stage = stageRef.current
      return () => {
        if (moveScene) stage.removeEventListener('pointermove', moveScene)
        if (resetScene) stage.removeEventListener('pointerleave', resetScene)
      }
    }, sectionRef)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(refreshFrame)
      media.revert()
    }
  }, [])

  function exploreServices() {
    const trigger = document.getElementById('services-navigation-trigger')
    if (!trigger) return
    const mobileTrigger = document.getElementById('mobile-navigation-trigger')
    if (mobileTrigger && getComputedStyle(mobileTrigger).display !== 'none' && mobileTrigger.getAttribute('aria-expanded') !== 'true') {
      mobileTrigger.click()
    }
    requestAnimationFrame(() => {
      if (trigger.getAttribute('aria-expanded') !== 'true') trigger.click()
      trigger.focus()
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFeedback(null)
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT
    if (!endpoint) {
      setFeedback({ error: true, message: 'Message delivery is currently unavailable. Please try again later.' })
      return
    }
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setSubmitting(true)
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!response.ok) throw new Error('Message delivery failed')
      form.reset()
      setFeedback({ error: false, message: 'Thank you! Your message has been sent.' })
    } catch {
      setFeedback({ error: true, message: 'We couldn’t send your message. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className="bg-[#f3f7fb] text-[#f5f9ff] [--hero-header-height:80px]">
      <div ref={stageRef} data-hero-stage className="relative isolate overflow-hidden bg-[#030d1e] xl:min-h-[max(46rem,calc(100svh-var(--hero-header-height)))]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div data-scene-parallax className="absolute -inset-x-[35%] -top-16 h-[32rem] will-change-transform motion-reduce:will-change-auto md:-inset-[2%] md:h-auto">
            <div data-scene-pointer className="absolute -inset-[2%]">
              <div data-scene-enter className="absolute -inset-[2%]">
                <Image src="/image/hero-data-core.webp" alt="" fill preload sizes="100vw" className="object-cover object-[70%_top] md:object-[64%_center]" />
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#030d1e_0%,#030d1ef2_48%,#030d1e35_82%,#030d1e30_100%)] md:bg-[linear-gradient(90deg,#030d1ef2_0%,#030d1ed9_38%,#030d1e45_75%,#030d1e20_100%),linear-gradient(0deg,#030d1e_0%,transparent_40%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(#7fd7ff33_1px,transparent_1px),linear-gradient(90deg,#7fd7ff33_1px,transparent_1px)] bg-size-[5rem_5rem] opacity-[0.06] mask-[linear-gradient(90deg,black,transparent_75%)]" />
          <div className="absolute top-10 right-0 aspect-square w-[70%] md:top-[8%] md:right-[1%] md:w-[48%]">
            <div data-orbit className="size-full rounded-full border border-dashed border-[#7cdcff30]" />
          </div>
          {particles.map(([left, top], index) => (
            <span key={index} data-particle className="absolute size-1 rounded-full bg-[#84ecff] shadow-[0_0_14px_3px_#00adef66]" style={{ left: `${left}%`, top: `${top}%` }} />
          ))}
        </div>

        <div className="container relative mx-auto flex flex-col px-4 py-6 sm:py-8 xl:min-h-[inherit]">
          <div data-eyebrow className="flex items-center justify-between gap-5">
            <span className="inline-flex items-center gap-3 text-[9px] leading-relaxed font-semibold tracking-[0.16em] text-[#c5d8eb] sm:text-[10px]">
              <i className="size-1.5 shrink-0 rounded-full bg-[#5ee5f8] shadow-[0_0_12px_#00adef]" /> DATA. AI. POSSIBILITY.
            </span>
            <span className="hidden text-[9px] leading-relaxed tracking-[0.16em] text-[#7d97af] lg:block">CONNECTED THINKING / REAL IMPACT</span>
          </div>

          <div className="relative grid flex-1 grid-cols-1 items-center pt-48 pb-8 sm:pt-52 sm:pb-10 md:min-h-[36rem] md:pt-20 xl:min-h-[34rem] xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:py-10">
            <div data-copy-parallax className="relative z-10 min-w-0 md:pr-36 lg:pr-56 xl:pr-0">
              <div data-title-parallax>
                <h1 id="hero-title" className="text-[clamp(2.125rem,8.8vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.055em] md:text-[clamp(3.75rem,7vw,5rem)] xl:text-[clamp(4rem,6.4vw,6.25rem)] xl:tracking-[-0.065em]">
                  <span className="-mb-2 block overflow-hidden pb-2 perspective-[700px]"><span data-title-line className="block origin-bottom-left">Your data.</span></span>
                  <span className="-mb-2 block overflow-hidden pb-2 perspective-[700px]"><span data-title-line className="block origin-bottom-left bg-linear-[100deg,#f0fdff_0%,#63ddff_33%,#00adef_86%] bg-clip-text text-transparent">Your advantage.</span></span>
                </h1>
              </div>
              <div data-intro className="mt-6 max-w-lg sm:mt-7 xl:max-w-[28rem] 2xl:max-w-lg">
                <p className="text-lg leading-normal font-medium text-[#ebf5ff] sm:text-xl">Turn complexity into possibility.</p>
                <p className="mt-3 text-sm leading-[1.85] text-[#a4b8cd] sm:text-base">Break down data barriers. Connect your systems. Build what comes next with an ISO 27001-certified data management company in Bangladesh.</p>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:mt-8 sm:flex sm:flex-wrap sm:gap-4">
                <button data-action type="button" onClick={exploreServices} className="group inline-flex min-h-12 cursor-pointer items-center justify-center gap-4 rounded-md border border-[#40cfff] bg-[#40cfff] px-5 py-3.5 text-sm font-semibold text-[#031221] shadow-[0_0_30px_#00adef20] transition-colors hover:border-[#87e4ff] hover:bg-[#87e4ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7ce4ff] motion-reduce:transition-none [&>svg]:shrink-0 [&>svg]:transition-transform motion-safe:[&:hover>svg]:translate-x-0.5 motion-safe:[&:hover>svg]:-translate-y-0.5">Explore Services <Arrow diagonal /></button>
                <a data-action href="#contact-form" className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-md border border-[#9abed542] bg-white/[0.02] px-5 py-3.5 text-sm font-semibold text-[#e2f1ff] transition-colors hover:border-[#9abed580] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7ce4ff] motion-reduce:transition-none [&>svg]:shrink-0">Request a Demo <Arrow /></a>
              </div>
              <div data-intro className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[10px] leading-relaxed text-[#9bb2c7] sm:mt-6 sm:text-xs">
                <span className="grid size-4 place-items-center rounded-full border border-[#65d8ee70] text-[10px] text-[#7de2f4]">✓</span> ISO 27001 certified
                <span aria-hidden="true" className="mx-1 hidden h-3 w-px bg-[#8fa9bf40] min-[400px]:block" /><span>Built on trust. Driven by data.</span>
              </div>
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 md:left-[62%] xl:left-[57%]">
              <div data-data-card className="absolute top-3 right-0 sm:top-5 md:top-[8%] xl:top-[10%]">
                <div data-float data-card-enter className="w-36 rounded-xl border border-[#9de9ff3b] bg-linear-[135deg,#123249b3,#06172fd9] p-3.5 shadow-[0_16px_50px_#00000030] backdrop-blur-lg sm:w-44 sm:p-4 xl:w-56 xl:p-5">
                  <span className="flex items-center gap-1.5 text-[6px] leading-relaxed font-semibold tracking-wider text-[#a7d7e8] sm:text-[7px] xl:text-[8px]"><i className="size-1 rounded-full bg-[#5ee5f8]" /> CONNECTED INTELLIGENCE</span>
                  <strong className="mt-2.5 block text-xs leading-normal font-medium tracking-tight sm:text-sm xl:mt-3.5 xl:text-lg">One ecosystem.<br />Endless possibilities.</strong>
                  <div className="mt-3 flex h-6 items-end gap-1 sm:h-8 xl:mt-4 xl:h-10 xl:gap-1.5">{[28, 46, 38, 62, 52, 76, 64, 88, 78, 100].map((height, index) => <i key={index} className="flex-1 rounded-t-sm bg-linear-to-t from-[#00adef30] to-[#68ddff]" style={{ height: `${height}%` }} />)}</div>
                </div>
              </div>
              <div data-data-card className="absolute bottom-[10%] left-[2%] hidden xl:block">
                <div data-float data-card-enter className="flex items-center gap-3 rounded-xl border border-[#a1e4ff35] bg-[#06182edb] px-5 py-4 backdrop-blur-lg">
                  <span className="grid size-9 place-items-center rounded-lg border border-[#7de7ff40] text-2xl text-[#5de1ff]">↗</span>
                  <div><span className="block text-[8px] tracking-wider text-[#86a5ba]">FROM STRATEGY TO EXECUTION</span><strong className="mt-1 block text-sm font-medium">Your next breakthrough.</strong></div>
                </div>
              </div>
              <div data-scroll-story className="absolute right-[1%] bottom-[16%] hidden border-l border-[#51dafc80] bg-linear-to-r from-[#031221ee] to-[#03122155] p-6 xl:block [@media(max-height:859px)]:hidden pointer-coarse:hidden motion-reduce:hidden">
                <span className="text-[9px] font-semibold tracking-[0.16em] text-[#87cbe0]">THE BIGGER PICTURE</span><p className="mt-3.5 text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-medium tracking-[-0.04em]">Less fragmented.<br /><em className="text-[#68ddff] not-italic">More connected.</em></p><div className="mt-5 h-0.5 w-12 bg-[#48d5ff]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-5 border-t border-[#86b1d12b] pt-6 sm:gap-10 sm:pt-7">
            <ul className="grid w-full grid-cols-3 gap-2 sm:w-auto sm:gap-0">
              {stats.map((stat, index) => (
                <li data-stat key={stat.label} className={`flex min-w-0 flex-col gap-2 sm:min-w-36 lg:min-w-44 ${index ? 'border-l border-[#86b1d129] pl-4 sm:pl-8' : 'sm:pr-8'}`}>
                  <span className="text-3xl leading-none font-medium tracking-[-0.05em] sm:text-4xl"><span className="sr-only">{stat.value} plus</span><span aria-hidden="true"><span data-hero-count={stat.value}>{stat.value}</span><span className="ml-1 text-xl text-[#43d1ff] sm:text-2xl">+</span></span></span>
                  <span className="max-w-32 text-[11px] leading-relaxed text-[#a9bfd3] sm:text-xs">{stat.label}</span>
                </li>
              ))}
            </ul>
            <div aria-hidden="true" className="hidden shrink-0 items-center gap-3 text-[9px] leading-relaxed tracking-widest text-[#9db4c7] xl:flex motion-reduce:hidden">
              <span className="relative block h-9 w-6 rounded-full border border-[#91bbd56b]"><i data-scroll-dot className="absolute top-2 left-2.5 h-1.5 w-0.5 rounded-sm bg-[#6bdcff]" /></span><span>SCROLL TO<br />CONNECT THE DOTS</span>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-white/[0.03]"><div data-scroll-progress className="h-full origin-left scale-x-0 bg-linear-to-r from-[#007cae] to-[#6be5ff] shadow-[0_0_12px_#00adef]" /></div>
      </div>

      <div id="contact-form" className="relative scroll-mt-[calc(var(--hero-header-height)+1rem)] bg-[#f3f7fb] py-12 text-[#102e4b] sm:py-16 lg:py-24">
        <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 sm:gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-20">
          <div data-contact-reveal className="min-w-0">
            <span className="text-[10px] leading-relaxed font-semibold tracking-[0.18em] text-[#08799f]">YOUR NEXT CHAPTER</span>
            <h2 className="mt-5 text-[clamp(2rem,7vw,3.25rem)] leading-[1.15] font-semibold tracking-[-0.05em] lg:text-[clamp(2.25rem,3.5vw,3.25rem)]">Big ideas.<br /><span className="text-[#3285b2]">Real conversations.</span></h2>
            <p className="mt-5 max-w-md text-base leading-[1.85] text-[#627b91]">Tell us where you want to go. Let’s connect the data, platforms, and strategy to get you there.</p>
            <div className="mt-8 hidden items-center gap-4 lg:flex"><span className="text-4xl leading-none text-[#00a0cf]">↗</span><p className="text-sm leading-relaxed text-[#59768c]">From your first question<br />to your next breakthrough.</p></div>
          </div>
          <div data-contact-reveal className="min-w-0 rounded-2xl border border-[#e1e9f1] bg-white p-5 shadow-[0_16px_60px_#15395108] sm:rounded-[20px] sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl font-semibold tracking-tight">Talk With Us</h3><span className="hidden items-center gap-2 text-xs text-[#718b9c] sm:inline-flex">Let’s make it happen <Arrow diagonal /></span></div>
            <form onSubmit={handleSubmit} aria-busy={submitting} className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.name} className={`min-w-0 ${field.name === 'phone' ? 'sm:col-span-2' : ''}`}>
                  <label htmlFor={`hero-${field.name}`} className="mb-2 block text-sm font-medium text-[#3b5b73]">{field.label}{field.required && <span aria-hidden="true" className="text-[#1589ad]"> *</span>}</label>
                  <input id={`hero-${field.name}`} name={field.name} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder} required={field.required} maxLength={field.name === 'phone' ? 40 : 200} className="min-h-12 w-full min-w-0 rounded-lg border border-[#dce6ee] bg-[#f8fafc] px-3.5 py-3 text-base text-[#143b55] transition-colors placeholder:text-[#8b9fad] focus:border-[#00adef] focus:bg-white focus:ring-2 focus:ring-[#00adef]/15 focus:outline-none" />
                </div>
              ))}
              <div className="min-w-0 sm:col-span-2"><label htmlFor="hero-description" className="mb-2 block text-sm font-medium text-[#3b5b73]">What are you working on?<span aria-hidden="true" className="text-[#1589ad]"> *</span></label><textarea id="hero-description" name="description" placeholder="Tell us about your project or inquiry..." required rows={3} maxLength={5000} className="block min-h-28 w-full min-w-0 resize-y rounded-lg border border-[#dce6ee] bg-[#f8fafc] px-3.5 py-3 text-base text-[#143b55] placeholder:text-[#8b9fad] focus:border-[#00adef] focus:bg-white focus:ring-2 focus:ring-[#00adef]/15 focus:outline-none" /></div>
              <button type="submit" disabled={submitting} className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded-lg border border-[#0d395c] bg-[#0d395c] px-5 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#175088] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00adef] disabled:cursor-wait disabled:opacity-60 sm:col-span-2">{submitting ? 'Sending...' : 'Send Message'} <Arrow diagonal /></button>
              <p aria-live="polite" aria-atomic="true" className={`text-sm leading-relaxed empty:hidden sm:col-span-2 ${feedback?.error ? 'text-[#b42335]' : 'text-[#175088]'}`}>{feedback?.message}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
