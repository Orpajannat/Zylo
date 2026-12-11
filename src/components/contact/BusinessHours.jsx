"use client";

import { useSyncExternalStore } from "react";
import ContactMotion from "./ContactMotion";
import ContactIcon from "./ContactIcon";
import { CONTACT } from "./contactData";

const officeClock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
function subscribeClock(callback) { const timer = window.setInterval(callback, 30000); return () => window.clearInterval(timer); }
function clockSnapshot() {
  const parts = Object.fromEntries(officeClock.formatToParts(new Date()).map(({ type, value }) => [type, value]));
  return `${parts.weekday}|${parts.hour}|${parts.minute}`;
}
function serverClockSnapshot() { return null; }

export default function BusinessHours() {
  const time = useSyncExternalStore(subscribeClock, clockSnapshot, serverClockSnapshot);
  const [day, hour = "09", minute = "00"] = time?.split("|") || [];
  const withinHours = ["Sun", "Mon", "Tue", "Wed", "Thu"].includes(day) && Number(hour) >= 9 && Number(hour) < 18;
  const hourAngle = (Number(hour) % 12) * 30 + Number(minute) / 2;
  const minuteAngle = Number(minute) * 6;
  const clockLabel = time ? `${Number(hour) % 12 || 12}:${minute} ${Number(hour) >= 12 ? "PM" : "AM"}` : "Dhaka time";

  return <ContactMotion aria-labelledby="contact-hours-heading" className="min-w-0 self-start rounded-3xl border border-[#7BCBEE] bg-[linear-gradient(145deg,#BFEAFF,#E9F8FF_72%)] p-5 sm:p-7">
    <div data-contact-reveal>
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#176F99]">A good time to reach us</p>
      <h2 id="contact-hours-heading" className="font-[family-name:var(--contact-display)] text-3xl font-semibold leading-[1.1] tracking-tight [overflow-wrap:anywhere]">Office hours.</h2>
      <p className="mt-3 text-sm leading-7 text-[#365F82]">Our team works on Dhaka time.</p>
    </div>
    <div data-contact-reveal className="my-6 flex min-w-0 flex-wrap items-center gap-4 rounded-2xl border border-[#D9EAF4] bg-white/80 p-4">
      <svg className="h-auto w-20 max-w-full shrink-0" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <circle cx="60" cy="60" r="51" fill="white" stroke="#B9DCEC" />
        <circle data-contact-spin data-origin="60 60" cx="60" cy="60" r="44" stroke="#70BCD9" strokeDasharray="2 10" />
        <path d="M60 20v5m0 70v5M20 60h5m70 0h5" stroke="#5F95B5" strokeWidth="2" strokeLinecap="round" />
        <path d="M60 60V37" transform={`rotate(${hourAngle} 60 60)`} stroke="#17508F" strokeWidth="4" strokeLinecap="round" />
        <path d="M60 60V27" transform={`rotate(${minuteAngle} 60 60)`} stroke="#00AEEF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="60" cy="60" r="4" fill="#17508F" />
      </svg>
      <div className="min-w-0"><p className="text-[9px] font-medium uppercase tracking-[0.13em] text-[#5F7D93]">Dhaka · GMT+6</p><p className="mt-1 font-[family-name:var(--contact-display)] text-2xl font-semibold tabular-nums text-[#245776] [overflow-wrap:anywhere]" aria-live="off">{clockLabel}</p><p className="mt-1 text-[10px] leading-5 text-[#55768D]">{time ? withinHours ? "Within regular office hours" : "Outside regular office hours" : "Bangladesh"}</p></div>
    </div>
    <dl data-contact-reveal className="divide-y divide-[#D7E7F1]">
      <div className="flex min-w-0 flex-wrap justify-between gap-x-4 gap-y-1 py-4"><dt className="text-sm font-medium leading-6 text-[#17508F]">Sunday–Thursday</dt><dd className="text-sm leading-6 text-[#486F8A]">9:00 AM – 6:00 PM</dd></div>
      <div className="flex min-w-0 flex-wrap justify-between gap-x-4 gap-y-1 py-4"><dt className="text-sm font-medium leading-6 text-[#17508F]">Friday–Saturday</dt><dd className="text-sm leading-6 text-[#5A778C]">Closed</dd></div>
    </dl>
    <div data-contact-reveal className="mt-5 border-t border-[#8ED3EE] pt-5"><p className="text-xs leading-6 text-[#55758C]">You can send us an email outside office hours, too.</p><a href={`mailto:${CONTACT.enquiries}`} className="mt-2 inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm text-xs font-semibold text-[#176F99] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6]"><span className="min-w-0 [overflow-wrap:anywhere]">{CONTACT.enquiries}</span><ContactIcon type="diagonal" className="size-4 shrink-0" /></a></div>
  </ContactMotion>;
}
