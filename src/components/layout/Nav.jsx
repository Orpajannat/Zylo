'use client'

import Link from 'next/link'
import { contactHref, serviceMenuRoutes } from './navigation'
import { useEffect, useId, useRef, useState } from 'react'

const aboutItems = ['Case Studies', 'Our Partners', 'Careers', 'Client Referral', 'Blog']
const aboutRoutes = { 'Case Studies': '/case-studies', 'Our Partners': '/our-partners', 'Blog': '/blog', 'Careers': contactHref('Careers'), 'Client Referral': contactHref('Client Referral') }
const services = [
  {
    label: 'Data & AI Strategy',
    slug: 'data-ai-strategy',
    pages: [
      { label: 'Data Strategy', slug: 'data-strategy' },
      { label: 'AI Strategy', slug: 'ai-strategy' },
      { label: 'Data & AI Roadmap', slug: 'data-ai-roadmap' },
      { label: 'Data Governance', slug: 'data-governance' },
    ],
  },
  {
    label: 'Data Modernization',
    slug: 'data-modernization',
    pages: [
      { label: 'Data Visualization', slug: 'data-visualization' },
      { label: 'Next-Gen Data Architecture', slug: 'next-gen-data-architecture' },
      { label: 'Cloud Data Transformation', slug: 'cloud-data-transformation' },
      { label: 'Data Engineering & Platform Integration', slug: 'data-engineering-platform-integration' },
      { label: 'Data Quality & Reliability Management', slug: 'data-quality-reliability-management' },
      { label: 'Metadata & Data Discovery Solutions', slug: 'metadata-data-discovery-solutions' },
      { label: 'DataOps & Pipeline Automation', slug: 'data-ops-pipeline-automation' },
    ],
  },
  {
    label: 'Business Analytics',
    slug: 'business-analytics',
    pages: [
      { label: 'Data Product Strategy & Design', slug: 'data-product-strategy-design' },
      { label: 'Conversational AI Analytics', slug: 'conversational-ai-analytics' },
      { label: 'Advanced Analytics & AI Solutions', slug: 'advanced-analytics-ai-solutions' },
    ],
  },
  {
    label: 'ERP Implementation',
    slug: 'erp-implementation',
    pages: [
      { label: 'Odoo', slug: 'odoo' },
      { label: 'Oracle', slug: 'oracle' },
    ],
  },
  {
    label: 'Cloud Services',
    slug: 'cloud-services',
    pages: [
      { label: 'Microsoft', slug: 'microsoft' },
      { label: 'Data Integration', slug: 'data-integration' },
      { label: 'DataOps', slug: 'data-ops' },
      { label: 'Data Platform Monetization', slug: 'data-platform-monetization' },
    ],
  },
]
const linkClassName = 'flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-base font-semibold text-[#007EA7] transition-colors hover:bg-sky-50 hover:text-[#175088] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EA7] xl:w-auto xl:justify-center xl:px-2 2xl:px-3'
const subitemClassName = 'block min-h-11 w-full rounded-md px-3 py-2.5 text-left text-sm leading-relaxed font-medium text-[#175088] wrap-break-word transition-colors hover:bg-sky-50 hover:text-[#007EA7] focus-visible:outline-2 focus-visible:outline-[#007EA7]'

function Dropdown({ label, href, nested = false, triggerId, children }) {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)
  const triggerRef = useRef(null)
  const panelId = useId()

  useEffect(() => {
    const breakpoint = window.matchMedia('(min-width: 1280px)')
    const close = () => setOpen(false)
    breakpoint.addEventListener('change', close)
    return () => breakpoint.removeEventListener('change', close)
  }, [])

  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      const insideNavigation = event.target.closest('nav[aria-label="Main navigation"]')
      if (!dropdownRef.current?.contains(event.target) && (window.matchMedia('(min-width: 1280px)').matches || !insideNavigation)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  return (
    <li
      ref={dropdownRef}
      className="relative min-w-0"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 1280px)').matches) setOpen(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 1280px)').matches) setOpen(false)
      }}
      onBlur={(event) => {
        if (window.matchMedia('(min-width: 1280px)').matches && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation()
          setOpen(false)
          triggerRef.current?.focus()
        }
      }}
      onClick={(event) => {
        if (event.target.closest('a')) setOpen(false)
      }}
    >
      <div className={href ? 'flex items-center rounded-lg text-[#007EA7] transition-colors hover:bg-sky-50 hover:text-[#175088] focus-within:bg-sky-50 focus-within:text-[#175088]' : undefined}>
      {href && <Link href={href} className="flex min-h-11 min-w-0 flex-1 items-center rounded-l-lg px-3 py-2.5 text-base font-semibold text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EA7] xl:flex-none xl:px-2 2xl:px-3">{label}</Link>}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={href ? `Toggle ${label} submenu` : undefined}
        onClick={() => setOpen(previous => !previous)}
        className={href ? 'grid size-11 shrink-0 place-items-center rounded-r-lg text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EA7] xl:w-6' : nested ? `${subitemClassName} flex items-center justify-between gap-3` : linkClassName}
      >
        {!href && <span className="min-w-0">{label}</span>}
        <svg aria-hidden="true" viewBox="0 0 12 8" width="10" height="7" className={`shrink-0 fill-current transition-transform ${open ? 'rotate-180' : ''} ${nested ? 'xl:-rotate-90' : ''}`}>
          <path d="M1 1h10L6 6z" />
        </svg>
      </button>
      </div>
      <ul
        id={panelId}
        hidden={!open}
        className={`ml-3 space-y-1 border-l border-sky-100 py-1 pl-3 xl:absolute xl:z-20 xl:ml-0 xl:space-y-0 xl:rounded-xl xl:border xl:bg-white xl:p-2 xl:shadow-lg ${nested ? 'xl:top-0 xl:left-full xl:w-80' : 'xl:top-full xl:left-0 xl:w-72'}`}
      >
        {open && children}
      </ul>
    </li>
  )
}

export default function Nav({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [navigationVersion, setNavigationVersion] = useState(0)
  const navRef = useRef(null)
  const toggleRef = useRef(null)
  const listId = useId()

  useEffect(() => {
    const breakpoint = window.matchMedia('(min-width: 1280px)')
    const reset = () => setMobileOpen(false)
    breakpoint.addEventListener('change', reset)
    return () => breakpoint.removeEventListener('change', reset)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    function closeOutside(event) {
      if (!navRef.current?.contains(event.target)) setMobileOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [mobileOpen])

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-4 xl:justify-between xl:gap-5"
      onClick={(event) => {
        if (event.target.closest('a')) {
          setMobileOpen(false)
          setNavigationVersion(version => version + 1)
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMobileOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && mobileOpen) {
          event.stopPropagation()
          setMobileOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <ul
        id={listId}
        className={`${mobileOpen ? 'absolute' : 'hidden'} inset-x-0 top-full z-50 max-h-[calc(100dvh-6rem)] w-full space-y-1 overflow-y-auto overscroll-contain border-t border-slate-100 bg-white p-4 shadow-lg xl:static xl:mx-auto xl:flex xl:max-h-none xl:w-auto xl:items-center xl:gap-2 xl:space-y-0 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none 2xl:gap-4`}
      >
        <li><Link href="/" className={linkClassName}>Home</Link></li>
        <Dropdown key={`about-${navigationVersion}`} label="About" href="/about">
          {aboutItems.map(item => <li key={item}><Link href={aboutRoutes[item]} className={subitemClassName}>{item}</Link></li>)}
        </Dropdown>
        <Dropdown key={`services-${navigationVersion}`} label="Services" href="/services" triggerId="services-navigation-trigger">
          {services.map(service => (
            <Dropdown key={service.slug} label={service.label} nested>
              {service.pages.map(page => <li key={page.slug}><Link href={serviceMenuRoutes[page.slug]} className={subitemClassName}>{page.label}</Link></li>)}
            </Dropdown>
          ))}
        </Dropdown>
        <li><Link href="/product" className={linkClassName}>Product</Link></li>
        <li><Link href="/contact" className={linkClassName}>Contact</Link></li>
      </ul>
      {children}
      <button
        ref={toggleRef}
        id="mobile-navigation-trigger"
        type="button"
        aria-expanded={mobileOpen}
        aria-controls={listId}
        aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMobileOpen(previous => !previous)}
        className="grid size-10 shrink-0 place-items-center rounded-lg border border-slate-200 text-[#175088] transition-colors hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EA7] xl:hidden"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d={mobileOpen ? 'm6 6 12 12M6 18 18 6' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>
    </nav>
  )
}
