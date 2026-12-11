import ContactMotion from "./ContactMotion";
import ContactIcon from "./ContactIcon";
import { CONTACT } from "./contactData";

const CHANNELS = [
  { title: "Project enquiries", copy: "Start a conversation about your next project.", value: CONTACT.enquiries, href: `mailto:${CONTACT.enquiries}`, icon: "mail" },
  { title: "Help & support", copy: "Get help with your data and existing solutions.", value: CONTACT.support, href: `mailto:${CONTACT.support}`, icon: "support" },
  { title: "A call works, too", copy: "Talk through your project with the team.", value: CONTACT.phone, href: CONTACT.phoneHref, icon: "phone" },
];

export default function ContactChannels() {
  return <ContactMotion aria-label="Ways to contact Zylo" className="container mx-auto min-w-0 px-4 py-8 sm:px-6 sm:py-10">
    <div className="grid min-w-0 gap-3 md:grid-cols-3 sm:gap-4">
      {CHANNELS.map((channel, index) => <div key={channel.title} data-contact-reveal className="min-w-0">
        <a data-contact-hover href={channel.href} className="group relative grid h-full min-w-0 grid-cols-[40px_minmax(0,1fr)] items-center gap-x-3 overflow-hidden rounded-2xl border border-[#8DD3F0] bg-[#E5F7FF] px-4 py-4 transition-[border-color,box-shadow] hover:border-[#8BC5E1] hover:shadow-[0_12px_35px_-25px_rgba(23,80,143,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none sm:px-6 md:flex md:flex-col md:items-stretch md:gap-0 md:py-5">
          <span className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#00AEEF] via-[#6AD6F8] to-[#B9ECFF]" aria-hidden="true" />
          <div className="row-span-2 flex items-center justify-between gap-3 md:mb-4"><span className="flex size-[40px] shrink-0 items-center justify-center rounded-xl bg-[#AFE5FC] text-[#17508F]"><ContactIcon type={channel.icon} className="size-[20px]" /></span><span className="hidden text-[9px] font-medium tabular-nums text-[#658398] md:inline" aria-hidden="true">0{index + 1}</span></div>
          <h2 className="col-start-2 min-w-0 text-sm font-semibold text-[#17508F] [overflow-wrap:anywhere]">{channel.title}</h2>
          <p className="mt-2 hidden text-xs leading-6 text-[#436B8C] md:block">{channel.copy}</p>
          <div className="col-start-2 mt-1 flex min-w-0 items-center justify-between gap-2 md:mt-4 md:border-t md:border-[#E7EFF5] md:pt-3"><span className="min-w-0 text-sm font-medium leading-6 text-[#176A92] [overflow-wrap:anywhere]">{channel.value}</span><ContactIcon type="diagonal" className="size-4 shrink-0 text-[#17508F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none" /></div>
        </a>
      </div>)}
    </div>
  </ContactMotion>;
}
