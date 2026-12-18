'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './TechnicalPartner.module.css'

const partners = [
  { name: 'Microsoft', slug: 'microsoft', color: '#00a4ef' },
  { name: 'Whiteklay', slug: 'whiteklay', color: '#095c95' },
  { name: 'Starburst', slug: 'starburst', color: '#162333' },
  { name: 'Odoo', slug: 'odoo', color: '#875a7b' },
  { name: 'MinIO', slug: 'minio', color: '#c80c39' },
  { name: 'Mozark', slug: 'mozark', color: '#05aec8' },
  { name: 'Databricks', slug: 'databricks', color: '#ff3621' },
  { name: 'Confluent', slug: 'confluent', color: '#102d5e' },
  { name: 'Brain System', slug: 'brain-system', color: '#28a745' },
  { name: 'Axentec', slug: 'axentec', color: '#ec1375' },
]

const rows = [partners.slice(0, 5), partners.slice(5)]

export default function TechnicalPartner() {
  const sectionRef = useRef(null)
  const controllerRef = useRef(null)
  const pausedRef = useRef(false)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const section = sectionRef.current
    const media = gsap.matchMedia()

    media.add({ always: 'all', motion: '(prefers-reduced-motion: no-preference)' }, (context) => {
      const motion = context.conditions.motion
      setReducedMotion(!motion)
      if (!motion) return

      const animations = [...section.querySelectorAll('[data-partner-track]')].map((track, index) => (
        gsap.fromTo(track,
          { xPercent: index === 0 ? 0 : -100 / 3 },
          { xPercent: index === 0 ? -100 / 3 : 0, duration: index === 0 ? 34 : 39, ease: 'none', repeat: -1, paused: true },
        )
      ))
      const flags = { visible: false, hovered: false }

      function syncPlayback() {
        const playing = flags.visible && !flags.hovered && !pausedRef.current && !document.hidden
        animations.forEach(animation => playing ? animation.play() : animation.pause())
      }

      controllerRef.current = {
        syncPlayback,
        hover: (hovered) => { flags.hovered = hovered; syncPlayback() },
      }

      const visibilityTrigger = ScrollTrigger.create({
        trigger: section, start: 'top bottom', end: 'bottom top',
        onToggle: self => { flags.visible = self.isActive; syncPlayback() },
        onRefresh: self => { flags.visible = self.isActive; syncPlayback() },
      })
      flags.visible = visibilityTrigger.isActive

      animations.push(gsap.to('[data-partner-light]', {
        xPercent: 45, scale: 1.15, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true,
      }))
      syncPlayback()
      document.addEventListener('visibilitychange', syncPlayback)

      gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: section, start: 'top 85%', once: true },
      })
        .from('[data-partner-eyebrow]', { y: 18, opacity: 0, duration: 0.7 }, 0)
        .from('[data-partner-heading]', { yPercent: 110, rotation: 3, duration: 1.1, stagger: 0.13 }, 0.1)
        .from('[data-partner-copy]', { y: 20, opacity: 0, duration: 0.8 }, 0.4)
        .from('[data-partner-row]', { y: 70, rotationX: 35, opacity: 0, duration: 1.2, stagger: 0.18, transformOrigin: 'center top' }, 0.3)
        .from('[data-partner-footer]', { y: 15, opacity: 0, duration: 0.7 }, 0.9)

      section.querySelectorAll('[data-partner-drift]').forEach((row, index) => {
        gsap.fromTo(row, { x: index === 0 ? -30 : 30 }, {
          x: index === 0 ? 30 : -30, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
        })
      })

      return () => {
        animations.forEach(animation => animation.kill())
        document.removeEventListener('visibilitychange', syncPlayback)
        controllerRef.current = null
      }
    }, sectionRef)

    return () => media.revert()
  }, [])

  function togglePause() {
    pausedRef.current = !pausedRef.current
    setPaused(pausedRef.current)
    controllerRef.current?.syncPlayback()
  }

  return (
    <section ref={sectionRef} id="technical-partners" aria-labelledby="technical-partners-title" className={styles.section}>
      <div aria-hidden="true" className={styles.backdrop}>
        <div data-partner-light className={styles.light} />
        <div className={styles.grid} />
      </div>

      <div className={styles.header}>
        <p data-partner-eyebrow className={styles.eyebrow}><span aria-hidden="true" /> CONNECTED BY POSSIBILITY</p>
        <h2 id="technical-partners-title" className={styles.title}>
          <span className={styles.titleMask}><span data-partner-heading>Our technical</span></span>
          <span className={styles.titleMask}><span data-partner-heading className={styles.accent}>partners.</span></span>
        </h2>
        <p data-partner-copy className={styles.description}>Leading platforms. Shared expertise.<br className={styles.mobileBreak} /> More possibilities for your business.</p>
      </div>

      <div
        id="partner-logo-wall"
        className={styles.wall}
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') controllerRef.current?.hover(true) }}
        onPointerLeave={() => controllerRef.current?.hover(false)}
      >
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} data-partner-drift className={styles.drift}>
            <div data-partner-row className={styles.row}>
              <div data-partner-track className={styles.track}>
                {[0, 1, 2].map(copy => (
                  <ul key={copy} aria-label={copy === 0 ? `Technology partners, row ${rowIndex + 1}` : undefined} aria-hidden={copy !== 0 ? true : undefined} className={`${styles.group} ${copy !== 0 ? styles.repeat : ''}`}>
                    {row.map(partner => (
                      <li key={partner.slug} className={styles.tile} style={{ '--partner-accent': partner.color }}>
                        <div className={styles.logo}>
                          <Image src={`/image/partners/${partner.slug}.webp`} alt={copy === 0 ? partner.name : ''} fill sizes="(max-width: 639px) 150px, (max-width: 1023px) 190px, 230px" className={styles.logoImage} />
                        </div>
                        <span aria-hidden="true" className={styles.partnerName}>{partner.name}</span>
                        <span aria-hidden="true" className={styles.tileAccent} />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div data-partner-footer className={styles.footer}>
        <p className={styles.caption}><span aria-hidden="true" className={styles.captionDot} /><strong>{partners.length} partners.</strong> One connected ecosystem.</p>
        <button type="button" onClick={togglePause} disabled={reducedMotion} aria-controls="partner-logo-wall" aria-label={reducedMotion ? 'Logo animation disabled for reduced motion' : paused ? 'Resume logo animation' : 'Pause logo animation'} aria-pressed={paused || reducedMotion} className={styles.pause}>
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">{paused || reducedMotion ? <path d="m8 5 12 7-12 7z" /> : <path d="M6 5h4v14H6zm8 0h4v14h-4z" />}</svg>
          {reducedMotion ? 'Motion off' : paused ? 'Resume motion' : 'Pause motion'}
        </button>
      </div>
    </section>
  )
}
