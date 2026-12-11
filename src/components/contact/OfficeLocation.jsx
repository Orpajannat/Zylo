import ContactMotion from "./ContactMotion";
import ContactIcon from "./ContactIcon";
import { CONTACT } from "./contactData";

export default function OfficeLocation() {
  return <ContactMotion id="contact-office" tabIndex={-1} aria-labelledby="contact-office-heading" className="relative scroll-mt-28 border-y border-[#91D5F1] bg-[#DFF5FF] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1686B6]">
    <div className="container mx-auto grid min-w-0 gap-7 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14 lg:py-14">
      <div data-contact-reveal className="min-w-0">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#17508F]">A cup of coffee?</p>
        <h2 id="contact-office-heading" className="font-[family-name:var(--contact-display)] text-[clamp(2rem,3.5vw,3.3rem)] font-semibold leading-[1.08] tracking-tight text-[#0D3768] [overflow-wrap:anywhere]">Meet us <span className="text-[#0086BA]">in Dhaka.</span></h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-[#365F82]">Visit our headquarters in Baridhara DOHS. We’re ready to welcome you and hear what you’re working on.</p>
        <div className="mt-6 flex min-w-0 items-start gap-3 border-t border-[#9DD6ED] pt-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#00AEEF] text-[#073667]"><ContactIcon type="pin" className="size-5" /></span><div className="min-w-0"><h3 className="text-sm font-semibold leading-6 text-[#17508F] [overflow-wrap:anywhere]">Zylo headquarters</h3><address className="mt-1 text-sm leading-7 text-[#365F82] not-italic [overflow-wrap:anywhere]">House: 379, Road: 6,<br />Baridhara DOHS, Dhaka,<br />Bangladesh</address></div></div>
        <a href={CONTACT.directions} target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex min-h-12 max-w-full items-center justify-between gap-5 rounded-xl bg-[#00AEEF] px-5 py-3 text-sm font-semibold text-[#073667] transition-colors hover:bg-[#76D9FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none"><span className="min-w-0 break-words">Get directions</span><ContactIcon type="diagonal" className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none" /><span className="sr-only"> (opens in a new tab)</span></a>
      </div>
      <div data-contact-reveal className="min-w-0 overflow-hidden rounded-3xl border-2 border-[#71C9EC] bg-white shadow-[0_20px_55px_-30px_rgba(0,174,239,0.35)]">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-[#B6E4F6] bg-[#E5F7FF] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17508F]"><span className="inline-flex items-center gap-2"><span data-contact-pulse className="size-1.5 rounded-full bg-[#00AEEF]" />Zylo headquarters</span><span>Dhaka, Bangladesh</span></div>
        <iframe id="contact-office-map" src={CONTACT.map} title="Google Maps: Zylo Lab, House 379, Road 6, Baridhara DOHS, Dhaka" loading="eager" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="block h-[360px] w-full border-0 sm:h-[430px]" />
        <a href={CONTACT.directions} target="_blank" rel="noopener noreferrer" className="flex min-h-12 min-w-0 items-center justify-between gap-3 border-t border-[#B6E4F6] px-4 py-3 text-xs font-semibold text-[#17508F] transition-colors hover:bg-[#E5F7FF] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none"><span className="min-w-0 break-words">Open in Google Maps</span><ContactIcon type="diagonal" className="size-4 shrink-0" /><span className="sr-only"> (opens in a new tab)</span></a>
      </div>
    </div>
  </ContactMotion>;
}
