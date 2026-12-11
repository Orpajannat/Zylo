"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Bricolage_Grotesque, Inter } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--footer-display" });
const body = Inter({ subsets: ["latin"], variable: "--footer-body" });

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "https://zylo-lab.com/about/" },
  { label: "Service", href: "https://zylo-lab.com/services/" },
  { label: "Case Studies", href: "https://zylo-lab.com/case-studies/" },
  { label: "Blog", href: "https://zylo-lab.com/blog/" },
];

const SERVICES = [
  { label: "Data Analytics", href: "https://zylo-lab.com/data-analytics/" },
  { label: "Business Intelligence", href: "https://zylo-lab.com/business-intelligence/" },
  { label: "Big Data Solutions", href: "https://zylo-lab.com/big-data-solutions/" },
  { label: "Microsoft Cloud", href: "https://zylo-lab.com/microsoft-cloud/" },
  { label: "ERP Implementation", href: "https://zylo-lab.com/odoo-erp/" },
  { label: "Integration Service", href: "https://zylo-lab.com/integration-services/" },
];

function useReducedMotion() {
  const subscribe = useCallback((callback) => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
  }, []);
  return useSyncExternalStore(subscribe, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
}

function Icon({ type, className = "size-5" }) {
  const paths = {
    arrow: ["M5 19 19 5M5 5h14v14"],
    up: ["M12 19V5m-6 6 6-6 6 6"],
    mail: ["M4 5h16v14H4V5Zm0 1 8 7 8-7"],
    phone: ["M8 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z"],
    pin: ["M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z", "M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type].map((d) => <path key={d} d={d} />)}</svg>;
}

function FooterLinks({ title, items, id }) {
  return <nav aria-labelledby={id} className="footer-block min-w-0">
    <h3 id={id} className="mb-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#315B79]">{title}</h3>
    <ul className="space-y-0.5">
      {items.map((item) => <li key={item.label} className="min-w-0">
        <Link href={item.href} className="group inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm py-2 text-sm leading-6 text-[#526F86] transition-colors hover:text-[#096E99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none">
          <span className="min-w-0 [overflow-wrap:anywhere]">{item.label}</span>
          <span className="h-px w-0 shrink-0 bg-[#00AEEF] transition-[width] duration-300 group-hover:w-3 group-focus-visible:w-3 motion-reduce:transition-none" aria-hidden="true" />
        </Link>
      </li>)}
    </ul>
  </nav>;
}

export default function Footer() {
  const root = useRef(null);
  const scrolling = useRef({ tween: null });
  const pendingContact = useRef(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  const scrollToContact = useCallback((target) => {
    const headerHeight = Math.ceil(document.querySelector("body > header")?.getBoundingClientRect().height || 0);
    scrolling.current.tween?.kill();
    scrolling.current.tween = gsap.to(window, {
      scrollTo: { y: target, offsetY: headerHeight + 16, autoKill: true },
      duration: reduced ? 0 : 1.35, ease: "power2.inOut",
      onComplete: () => target.querySelector("input")?.focus({ preventScroll: true }),
    });
  }, [reduced]);

  const goToContact = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById("contact-form");
    if (!target) {
      pendingContact.current = true;
      return;
    }
    event.preventDefault();
    scrollToContact(target);
  };

  useEffect(() => {
    if (pathname !== "/" || !pendingContact.current) return;
    let frame;
    const arrive = () => {
      const target = document.getElementById("contact-form");
      if (!target || !pendingContact.current) return;
      observer.disconnect();
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          pendingContact.current = false;
          ScrollTrigger.refresh();
          scrollToContact(target);
        });
      });
    };
    const observer = new MutationObserver(arrive);
    observer.observe(document.body, { childList: true, subtree: true });
    arrive();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [pathname, scrollToContact]);

  const backToTop = () => {
    scrolling.current.tween?.kill();
    scrolling.current.tween = gsap.to(window, {
      scrollTo: { y: 0, autoKill: true }, duration: reduced ? 0 : 1.3, ease: "power2.inOut",
      onComplete: () => document.querySelector('body > header a[aria-label="ZYLO home"]')?.focus({ preventScroll: true }),
    });
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    const scrollState = scrolling.current;
    if (reduced) return () => scrollState.tween?.kill();
    const el = root.current;
    let visible = false;
    let flow;
    const sync = () => flow?.paused(!visible || document.hidden);
    const context = gsap.context(() => {
      gsap.from(".footer-invitation", { opacity: 0, y: 28, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".footer-invitation", start: "top 93%", toggleActions: "play none none reverse" } });
      gsap.utils.toArray(".footer-block").forEach((block) => {
        gsap.from(block, { opacity: 0, y: 22, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: block, start: "top 96%", toggleActions: "play none none reverse" } });
      });
      flow = gsap.to(".footer-data-flow", { strokeDashoffset: -32, duration: 2.5, ease: "none", repeat: -1, paused: true });
    }, el);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      scrollState.tween?.kill();
      context.revert();
    };
  }, [reduced]);

  return (
    <footer ref={root} id="site-footer" aria-label="Zylo footer" className={[display.variable, body.variable, "relative isolate min-w-0 overflow-x-clip border-t border-[#DCEAF3] bg-[#F8FBFE] font-[family-name:var(--footer-body)] text-[#153C59]"].join(" ")}>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_15%_0%,#DDF3FD,transparent_70%)]" />
        <div className="absolute -top-64 -right-32 size-[34rem] rounded-full border border-[#ACD6EB]/25 p-16"><div className="size-full rounded-full border border-[#ACD6EB]/20" /></div>
      </div>

      <div className="container mx-auto min-w-0 px-4 sm:px-6">
        <section aria-labelledby="footer-invitation-heading" className="footer-invitation grid min-w-0 gap-6 border-b border-[#D8E8F2] py-9 sm:py-11 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
          <div className="min-w-0">
            <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#116F99]"><span className="h-px w-6 bg-[#00AEEF]" />Let’s build what’s next</p>
            <h2 id="footer-invitation-heading" className="max-w-[26ch] font-[family-name:var(--footer-display)] text-[clamp(1.7rem,3.2vw,2.9rem)] font-semibold leading-[1.12] tracking-tight [overflow-wrap:anywhere]">Your next advantage starts with <span className="text-[#1686B6]">a conversation.</span></h2>
          </div>
          <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3 lg:justify-end">
            <Link href={pathname === "/contact" ? "/contact#contact-form" : "/#contact-form"} scroll={false} onClick={goToContact} className="group inline-flex min-h-12 max-w-full items-center justify-between gap-6 rounded-xl border border-[#BBDCEC] bg-white px-5 py-3 text-sm font-semibold text-[#17508F] shadow-[0_8px_25px_-18px_rgba(23,80,143,0.4)] transition-[border-color,background-color] hover:border-[#1686B6] hover:bg-[#EAF7FD] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none"><span className="min-w-0 break-words">Let’s talk</span><Icon type="arrow" className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" /></Link>
            <a href="mailto:info@zylo-lab.com" className="inline-flex min-h-11 min-w-0 items-center rounded-sm py-2 text-xs font-medium text-[#526F86] underline decoration-[#ACCEDE] underline-offset-4 transition-colors hover:text-[#096E99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none [overflow-wrap:anywhere]">info@zylo-lab.com</a>
          </div>
        </section>

        <div className="grid min-w-0 gap-9 py-9 sm:py-11 md:grid-cols-2 md:gap-x-10 md:gap-y-9 xl:grid-cols-[1.05fr_1.45fr_1.1fr] xl:gap-12">
          <div className="footer-block min-w-0">
            <Link href="/" aria-label="Zylo home" className="inline-block max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6]"><Image src="/image/zylo-logo.png" alt="ZYLO Data & AI" width={2022} height={778} sizes="(min-width: 640px) 192px, 176px" className="h-auto w-44 max-w-full sm:w-48" /></Link>
            <p className="mt-5 font-[family-name:var(--footer-display)] text-xl font-semibold tracking-tight [overflow-wrap:anywhere]">Your Data. Your Advantage.</p>
            <p className="mt-3 max-w-[34ch] text-sm leading-7 text-[#5A758A] [overflow-wrap:anywhere]">Transforming businesses through intelligent data solutions and cutting-edge technology.</p>
            <div className="mt-5 flex max-w-full items-center gap-3">
              <Image src="/image/iso-27001-certified.png" alt="ISO 27001 certification emblem" width={1254} height={1254} sizes="40px" className="size-10 shrink-0 object-contain" />
              <p className="min-w-0 text-[10px] leading-5 text-[#5C7488]">ISO 27001 certified<br /><span className="text-[#5C7488]">Information security management</span></p>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-[0.8fr_1.2fr] gap-5 sm:gap-8">
            <FooterLinks title="Quick Links" items={QUICK_LINKS} id="footer-quick-links" />
            <FooterLinks title="Our Services" items={SERVICES} id="footer-services" />
          </div>

          <section aria-labelledby="footer-contact-heading" className="footer-block min-w-0 md:col-span-2 xl:col-span-1">
            <h3 id="footer-contact-heading" className="mb-5 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#315B79]">Contact Us</h3>
            <address className="grid min-w-0 gap-4 not-italic md:grid-cols-3 md:gap-6 xl:grid-cols-1 xl:gap-4">
              <a href="mailto:info@zylo-lab.com" className="group flex min-h-11 min-w-0 items-start gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#DCEBF4] bg-white text-[#2785B4] transition-colors group-hover:bg-[#E8F6FC] motion-reduce:transition-none"><Icon type="mail" className="size-4" /></span>
                <span className="min-w-0"><span className="block text-[9px] font-medium uppercase tracking-[0.12em] text-[#5C7488]">Email</span><span className="mt-0.5 block text-sm leading-6 text-[#426B88] transition-colors group-hover:text-[#096E99] motion-reduce:transition-none [overflow-wrap:anywhere]">info@zylo-lab.com</span></span>
              </a>
              <a href="tel:+8801799920150" className="group flex min-h-11 min-w-0 items-start gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#DCEBF4] bg-white text-[#2785B4] transition-colors group-hover:bg-[#E8F6FC] motion-reduce:transition-none"><Icon type="phone" className="size-4" /></span>
                <span className="min-w-0"><span className="block text-[9px] font-medium uppercase tracking-[0.12em] text-[#5C7488]">Call</span><span className="mt-0.5 block text-sm leading-6 text-[#426B88] transition-colors group-hover:text-[#096E99] motion-reduce:transition-none [overflow-wrap:anywhere]">+880 1799-920150</span></span>
              </a>
              <a href="https://maps.app.goo.gl/FCdMUBQbDnEH8hog7" target="_blank" rel="noopener noreferrer" className="group flex min-h-11 min-w-0 items-start gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6]">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#DCEBF4] bg-white text-[#2785B4] transition-colors group-hover:bg-[#E8F6FC] motion-reduce:transition-none"><Icon type="pin" className="size-4" /></span>
                <span className="min-w-0"><span className="block text-[9px] font-medium uppercase tracking-[0.12em] text-[#5C7488]">Visit</span><span className="mt-0.5 block text-sm leading-6 text-[#426B88] transition-colors group-hover:text-[#096E99] motion-reduce:transition-none [overflow-wrap:anywhere]">House: 379, Road: 6,<br />Baridhara DOHS, Dhaka,<br />Bangladesh</span><span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-medium text-[#116F99]">View on map<Icon type="arrow" className="size-3" /></span><span className="sr-only"> (opens in a new tab)</span></span>
              </a>
            </address>
          </section>
        </div>

        <div className="relative h-px bg-[#D9E8F1]" aria-hidden="true"><svg className="absolute -top-1.5 left-0 h-3 w-full" viewBox="0 0 1200 12" preserveAspectRatio="none" fill="none"><path className="footer-data-flow" d="M0 6H1200" stroke="#70C5E6" strokeWidth="1" strokeDasharray="2 14" /><circle cx="1" cy="6" r="2.5" fill="#31ABD4" /><circle cx="1199" cy="6" r="2.5" fill="#31ABD4" /></svg></div>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 sm:py-5">
          <p className="text-[11px] leading-6 text-[#5C7488] [overflow-wrap:anywhere]">© 2026 Zylo Lab. All Rights Reserved.</p>
          <button type="button" onClick={backToTop} className="group inline-flex min-h-11 items-center gap-3 rounded-md px-1 py-2 text-[11px] font-medium text-[#52738C] transition-colors hover:text-[#096E99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none">Back to top<span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#D3E4F0] bg-white"><Icon type="up" className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" /></span></button>
        </div>
      </div>
    </footer>
  );
}
