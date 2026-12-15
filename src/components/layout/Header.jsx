import Image from 'next/image'
import Nav from './Nav'
import Link from 'next/link'
import { siteContainerClass } from './layoutClasses'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      <div className={`${siteContainerClass} relative flex min-h-16 items-center justify-between gap-3 py-2 sm:gap-5 sm:py-3 xl:gap-8 xl:py-2`}>
        <Link href="/" aria-label="ZYLO home" className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EA7]">
          <Image
            src="/image/zylo-logo.png"
            alt="ZYLO Data & AI"
            width={2022}
            height={778}
            sizes="(max-width: 639px) 112px, (max-width: 1279px) 152px, 180px"
            className="h-auto w-28 object-contain sm:w-38 xl:w-45"
          />
        </Link>
        <Nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3 xl:gap-4">
            <Image
              src="/image/iso-27001-certified.png"
              alt="ISO 27001 Information Security Management System Certified"
              width={1254}
              height={1254}
              sizes="(max-width: 639px) 32px, (max-width: 1279px) 48px, 56px"
              className="size-8 shrink-0 object-contain sm:size-12 xl:size-14"
            />
            <Link href="/contact#contact-form" aria-label="Book Consultation" className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#00ADEF] px-2.5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#007EA7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EA7] sm:px-4 sm:text-sm">
              <span className="sm:hidden">Consult</span><span className="hidden sm:inline">Book Consultation</span>
            </Link>
          </div>
        </Nav>
      </div>
    </header>
  )
}
