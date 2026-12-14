"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactMotion, { useReducedMotion } from "./ContactMotion";
import ContactIcon from "./ContactIcon";
import { CONTACT, SERVICES, emailDraft } from "./contactData";

const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;
const fieldClass = "min-h-12 w-full min-w-0 rounded-xl border border-[#ABD8EE] bg-[#F1FAFF] px-3.5 py-3 text-sm leading-6 text-[#224D6C] transition-colors placeholder:text-[#6D879A] focus:border-[#1686B6] focus:bg-white focus:ring-2 focus:ring-[#1686B6]/10 focus:outline-none motion-reduce:transition-none";
const FIELDS = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your name", autoComplete: "name", required: true, maxLength: 200 },
  { name: "email", label: "Email address", type: "email", placeholder: "you@company.com", autoComplete: "email", required: true, maxLength: 254 },
  { name: "phone", label: "Phone number", type: "tel", placeholder: "+880…", autoComplete: "tel", required: false, maxLength: 40 },
  { name: "company", label: "Company name", type: "text", placeholder: "Your company", autoComplete: "organization", required: false, maxLength: 200 },
];

function ServiceSelect({ defaultValue = "" }) {
  return <select id="contact-interest" name="interest" required defaultValue={defaultValue} className={fieldClass}><option value="" disabled>Select a service</option>{SERVICES.map(service => <option key={service} value={service}>{service}</option>)}</select>;
}

function InterestSelect() {
  const params = useSearchParams();
  const interest = params.get("interest");
  const selected = SERVICES.includes(interest) ? interest : "";
  return <ServiceSelect key={selected} defaultValue={selected} />;
}

export default function ContactForm() {
  const request = useRef(null);
  const statusRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const reduced = useReducedMotion();
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (!status) return;
    ScrollTrigger.refresh(true);
    statusRef.current?.focus({ preventScroll: true });
    statusRef.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "instant" : "smooth" });
  }, [status, reduced]);

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
    if (!values.name || !values.message) {
      setStatus({ type: "error", message: "Please add your name and a message with a little detail about your project." });
      return;
    }
    if (!endpoint) {
      setStatus({ type: "draft", message: "Your draft is ready. Open it in your email app to send it to our team.", draft: emailDraft(values) });
      return;
    }
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setSending(true);
    setStatus(null);
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, description: values.message }), signal: controller.signal,
      });
      if (!response.ok) throw new Error("Message delivery failed");
      form.reset();
      setStatus({ type: "success", message: "Thank you. Your message has been sent to our team." });
    } catch {
      if (!form.isConnected) return;
      setStatus({ type: "error", message: "We couldn’t deliver your message. Your details are still here; you can try again or send the draft by email.", draft: emailDraft(values) });
    } finally {
      window.clearTimeout(timeout);
      if (form.isConnected) setSending(false);
    }
  }

  return <ContactMotion id="contact-form" aria-labelledby="contact-form-heading" className="min-w-0 scroll-mt-28">
    <header data-contact-reveal className="mb-6 min-w-0">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#176F99]">A little context goes a long way</p>
      <h2 id="contact-form-heading" className="font-[family-name:var(--contact-display)] text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-[1.12] tracking-tight [overflow-wrap:anywhere]">Tell us <span className="text-[#0086BA]">what you have in mind.</span></h2>
      <p className="mt-3 text-sm leading-7 text-[#365F82]">Share a brief outline so we can prepare a tailored response. Expect a reply within 24 hours.</p>
    </header>
    <div data-contact-reveal className="min-w-0 relative overflow-hidden rounded-3xl border-2 border-[#8ED3EE] bg-white p-5 shadow-[0_18px_55px_-35px_rgba(23,80,143,0.2)] sm:p-7">
      <span className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#00AEEF] via-[#64D5F7] to-[#B8ECFF]" aria-hidden="true" />
      <form aria-labelledby="contact-form-heading" onSubmit={submit} onChange={() => { if (status) setStatus(null); }} aria-busy={sending}>
        <fieldset disabled={sending} className="grid min-w-0 gap-x-5 gap-y-5 border-0 p-0 sm:grid-cols-2">
          <legend className="sr-only">Project enquiry details</legend>
          {FIELDS.map((field) => <div key={field.name} className="min-w-0"><label htmlFor={"contact-" + field.name} className="mb-2 block text-xs font-semibold leading-5 text-[#365E7B] [overflow-wrap:anywhere]">{field.label}{field.required ? <span aria-hidden="true" className="ml-1 text-[#17508F]">*</span> : <span className="ml-1 inline-block font-normal text-[#658195]">(optional)</span>}</label><input {...field} id={"contact-" + field.name} className={fieldClass} /></div>)}
          <div className="min-w-0 sm:col-span-2"><label htmlFor="contact-interest" className="mb-2 block text-xs font-semibold leading-5 text-[#365E7B] [overflow-wrap:anywhere]">What are you interested in?<span aria-hidden="true" className="ml-1 text-[#17508F]">*</span></label><Suspense fallback={<ServiceSelect />}><InterestSelect /></Suspense></div>
          <div className="min-w-0 sm:col-span-2"><label htmlFor="contact-message" className="mb-2 block text-xs font-semibold leading-5 text-[#365E7B] [overflow-wrap:anywhere]">Your message<span aria-hidden="true" className="ml-1 text-[#17508F]">*</span></label><textarea id="contact-message" name="message" required maxLength={5000} rows={5} placeholder="Tell us about your goals, current setup, or project requirements…" className={[fieldClass, "min-h-36 resize-y"].join(" ")} /></div>
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-4 border-t border-[#E1ECF4] pt-5 sm:col-span-2">
            <p className="max-w-[25ch] text-[11px] leading-6 text-[#5C788E]">{endpoint ? "We’ll get back to the email you provide." : "Prepare your message, then send it through your email app."}</p>
            <button type="submit" className="group inline-flex min-h-12 max-w-full items-center justify-between gap-5 rounded-xl bg-[#00AEEF] px-5 py-3 text-sm font-semibold text-[#073667] transition-colors hover:bg-[#76D9FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087EAE] disabled:cursor-wait disabled:opacity-60 motion-reduce:transition-none"><span className="min-w-0 break-words">{sending ? "Sending…" : endpoint ? "Send message" : "Prepare message"}</span><ContactIcon type="arrow" className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /></button>
          </div>
        </fieldset>
        {status && <div ref={statusRef} tabIndex={-1} role={status.type === "error" ? "alert" : "status"} aria-live="polite" className={["mt-5 min-w-0 rounded-xl border p-4 text-sm leading-7 focus:outline-2 focus:outline-offset-2 focus:outline-[#1686B6]", status.type === "error" ? "border-[#E9C9C9] bg-[#FFF8F7] text-[#8D3E3E]" : "border-[#BBDDEC] bg-[#EFF9FE] text-[#315F7D]"].join(" ")}><p className="[overflow-wrap:anywhere]">{status.message}</p>{status.draft && <a href={status.draft} className="mt-2 inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm text-xs font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1686B6]"><span className="min-w-0 break-words">Open email draft to {CONTACT.enquiries}</span><ContactIcon type="diagonal" className="size-4 shrink-0" /></a>}</div>}
      </form>
    </div>
  </ContactMotion>;
}
