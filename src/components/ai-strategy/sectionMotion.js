import gsap from "gsap";

export function animateAISections(page, { desktop, track, loops }) {
  const select = selector => Array.from(page.querySelectorAll(selector));
  const trigger = element => ({ trigger: element, start: "top 91%", toggleActions: "play none none none" });
  const stagger = desktop ? .09 : .06;

  select("[data-ai-section]").forEach(section => {
    const words = section.querySelectorAll("[data-ai-word]");
    if (words.length) track(gsap.from(words, { yPercent: 115, opacity: 0, duration: .85, stagger: .035, ease: "power4.out", scrollTrigger: trigger(section) }));
  });
  select("[data-ai-eyebrow-line]").forEach(line => track(gsap.from(line, { scaleX: 0, duration: .9, ease: "power3.out", scrollTrigger: trigger(line) })));

  // Give distinct groups their own choreography instead of stacking fades.
  select("[data-ai-section] [data-ai-reveal]").filter(element =>
    !element.matches("[data-ai-feature], [data-ai-image-card], [data-ai-accordion], [role='tablist']") &&
    !element.closest("[data-ai-step]") && !element.querySelector("[data-ai-service]")
  ).forEach(element => track(gsap.from(element, { y: 24, opacity: 0, duration: .75, ease: "power3.out", scrollTrigger: trigger(element) })));

  const outcomes = page.querySelector("[data-ai-foundations]");
  track(gsap.from(outcomes.children, { y: 22, opacity: 0, stagger, duration: .75, ease: "power3.out", scrollTrigger: trigger(outcomes) }));

  select("[data-ai-card]").forEach(card => {
    const siblings = Array.from(card.parentElement.children).filter(element => element.hasAttribute("data-ai-card"));
    const timeline = gsap.timeline({ delay: siblings.indexOf(card) * stagger, scrollTrigger: trigger(card) });
    timeline.from(card, { y: 36, opacity: 0, scale: .97, duration: .8, ease: "power3.out" });
    const paths = card.querySelectorAll("[data-ai-draw]");
    const nodes = card.querySelectorAll("[data-ai-node]");
    if (paths.length) timeline.from(paths, { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.1, stagger: .08, ease: "power2.inOut" }, .2);
    if (nodes.length) timeline.from(nodes, { scale: .6, opacity: 0, transformOrigin: "50% 50%", duration: .65, stagger: .065, ease: "back.out(1.3)" }, .25);
    if (card.tagName === "ARTICLE") {
      const items = card.querySelectorAll("li");
      if (items.length) timeline.from(items, { x: -12, opacity: 0, duration: .55, stagger: .07, ease: "power2.out" }, .25);
    }
    track(timeline);
  });

  select("[data-ai-step]").forEach(step => {
    const timeline = gsap.timeline({ scrollTrigger: trigger(step) });
    timeline.from(step.querySelector(":scope > span"), { scale: 0, duration: .5, ease: "back.out(1.6)" });
    timeline.from(step.querySelector("h3"), { x: -18, opacity: 0, duration: .65, ease: "power3.out" }, .05);
    timeline.from(step.querySelectorAll("p"), { y: 16, opacity: 0, stagger: .09, duration: .65, ease: "power3.out" }, .15);
    track(timeline);
  });
  const roadmap = page.querySelector("[data-ai-delivery-visual]");
  track(gsap.from(roadmap, { y: 28, opacity: 0, duration: .85, ease: "power3.out", scrollTrigger: trigger(roadmap) }));
  const delivery = page.querySelector("[data-ai-delivery]");
  gsap.fromTo(page.querySelector("[data-ai-delivery-line]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: delivery, start: "top 40%", end: "bottom 65%", scrub: .8 } });

  select("[data-ai-image-card]").forEach(card => {
    const timeline = gsap.timeline({ scrollTrigger: trigger(card) });
    timeline.from(card, { y: 30, opacity: 0, duration: .9, ease: "power3.out" });
    timeline.from(card.querySelector("img"), { scale: 1.12, duration: 1.5, ease: "power3.out" }, 0);
    track(timeline);
  });
  select("[data-ai-feature]").forEach((feature, index) => {
    const timeline = gsap.timeline({ delay: index % (desktop ? 2 : 1) * stagger, scrollTrigger: trigger(feature) });
    timeline.from(feature, { y: 26, opacity: 0, duration: .7, ease: "power3.out" });
    timeline.from(feature.querySelector("svg"), { scale: .65, rotation: -12, duration: .65, ease: "back.out(1.4)" }, .1);
    track(timeline);
  });
  const partnerStrip = page.querySelector("[data-ai-partner-row]");
  track(gsap.from(partnerStrip, { y: 24, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: trigger(partnerStrip) }));
  const partnerWindow = page.querySelector("[data-ai-partner-window]");
  const partnerTrack = page.querySelector("[data-ai-partner-track]");
  loops(partnerWindow, [gsap.fromTo(partnerTrack, { xPercent: 0 }, { xPercent: -50, duration: 38, ease: "none", repeat: -1, paused: true })], { pauseOnHover: true });

  const tabs = page.querySelector("[role='tablist']");
  track(gsap.from(tabs.children, { y: 18, opacity: 0, stagger: .045, duration: .6, ease: "power3.out", scrollTrigger: trigger(tabs) }));
  select("[data-ai-accordion]").forEach((row, index) => track(gsap.from(row, { y: 18, opacity: 0, duration: .65, delay: index % 3 * .045, ease: "power3.out", scrollTrigger: trigger(row) })));

  const rings = page.querySelector("[data-ai-closing-rings]");
  loops(rings.closest("section"), [gsap.to(rings, { scale: 1.1, opacity: .45, duration: 4.5, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true })]);
  const contact = page.querySelector("[data-ai-contact-card]");
  track(gsap.from(contact, { y: 30, scale: .97, opacity: 0, duration: .85, ease: "power3.out", scrollTrigger: trigger(contact) }));
  const services = select("[data-ai-service]").map(link => link.parentElement);
  track(gsap.from(services, { y: 24, opacity: 0, stagger: .08, duration: .7, ease: "power3.out", scrollTrigger: trigger(services[0].parentElement) }));
}
