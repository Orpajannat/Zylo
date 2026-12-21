import gsap from "gsap";

export function animateStrategySections(page, { desktop, track, loops }) {
  const select = selector => Array.from(page.querySelectorAll(selector));
  const trigger = element => ({ trigger: element, start: "top 91%", toggleActions: "play none none none" });
  const stagger = desktop ? .09 : .06;

  select("[data-ds-section]").forEach(section => {
    const words = section.querySelectorAll("[data-ds-word]");
    if (words.length) track(gsap.from(words, { yPercent: 115, opacity: 0, duration: .85, stagger: .035, ease: "power4.out", scrollTrigger: trigger(section) }));
  });
  select("[data-ds-eyebrow-line]").forEach(line => track(gsap.from(line, { scaleX: 0, duration: .9, ease: "power3.out", scrollTrigger: trigger(line) })));

  // Give distinct groups their own choreography instead of stacking fades.
  select("[data-ds-section] [data-ds-reveal]").filter(element =>
    !element.matches("[data-ds-feature], [data-ds-image-card], [data-ds-accordion], [role='tablist']") &&
    !element.closest("[data-ds-step]") && !element.querySelector("[data-ds-service]")
  ).forEach(element => track(gsap.from(element, { y: 24, opacity: 0, duration: .75, ease: "power3.out", scrollTrigger: trigger(element) })));

  const outcomes = page.querySelector("[data-ds-outcomes]");
  track(gsap.from(outcomes.children, { y: 22, opacity: 0, stagger, duration: .75, ease: "power3.out", scrollTrigger: trigger(outcomes) }));

  select("[data-ds-card]").forEach(card => {
    const siblings = Array.from(card.parentElement.children).filter(element => element.hasAttribute("data-ds-card"));
    const timeline = gsap.timeline({ delay: siblings.indexOf(card) * stagger, scrollTrigger: trigger(card) });
    timeline.from(card, { y: 36, opacity: 0, scale: .97, duration: .8, ease: "power3.out" });
    const paths = card.querySelectorAll("[data-ds-draw]");
    const bars = card.querySelectorAll("[data-ds-bar]");
    if (paths.length) timeline.from(paths, { strokeDasharray: 1, strokeDashoffset: 1, duration: 1.1, stagger: .08, ease: "power2.inOut" }, .2);
    if (bars.length) timeline.from(bars, { scaleY: 0, transformOrigin: "50% 100%", duration: .85, stagger: .09, ease: "back.out(1.2)" }, .2);
    if (card.tagName === "ARTICLE") {
      const items = card.querySelectorAll("li");
      if (items.length) timeline.from(items, { x: -12, opacity: 0, duration: .55, stagger: .07, ease: "power2.out" }, .25);
    }
    track(timeline);
  });

  select("[data-ds-step]").forEach(step => {
    const timeline = gsap.timeline({ scrollTrigger: trigger(step) });
    timeline.from(step.querySelector(":scope > span"), { scale: 0, duration: .5, ease: "back.out(1.6)" });
    timeline.from(step.querySelector("h3"), { x: -18, opacity: 0, duration: .65, ease: "power3.out" }, .05);
    timeline.from(step.querySelectorAll("p"), { y: 16, opacity: 0, stagger: .09, duration: .65, ease: "power3.out" }, .15);
    track(timeline);
  });
  const roadmap = page.querySelector("[data-ds-delivery-visual]");
  track(gsap.from(roadmap, { y: 28, opacity: 0, duration: .85, ease: "power3.out", scrollTrigger: trigger(roadmap) }));
  const delivery = page.querySelector("[data-ds-delivery]");
  gsap.fromTo(page.querySelector("[data-ds-delivery-line]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: delivery, start: "top 40%", end: "bottom 65%", scrub: .8 } });

  select("[data-ds-image-card]").forEach(card => {
    const timeline = gsap.timeline({ scrollTrigger: trigger(card) });
    timeline.from(card, { y: 30, opacity: 0, duration: .9, ease: "power3.out" });
    timeline.from(card.querySelector("img"), { scale: 1.12, duration: 1.5, ease: "power3.out" }, 0);
    track(timeline);
  });
  select("[data-ds-feature]").forEach((feature, index) => {
    const timeline = gsap.timeline({ delay: index % (desktop ? 2 : 1) * stagger, scrollTrigger: trigger(feature) });
    timeline.from(feature, { y: 26, opacity: 0, duration: .7, ease: "power3.out" });
    timeline.from(feature.querySelector("svg"), { scale: .65, rotation: -12, duration: .65, ease: "back.out(1.4)" }, .1);
    track(timeline);
  });
  const partnerStrip = page.querySelector("[data-ds-partner-row]");
  track(gsap.from(partnerStrip, { y: 24, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: trigger(partnerStrip) }));
  const partnerWindow = page.querySelector("[data-ds-partner-window]");
  const partnerTrack = page.querySelector("[data-ds-partner-track]");
  loops(partnerWindow, [gsap.fromTo(partnerTrack, { xPercent: 0 }, { xPercent: -50, duration: 38, ease: "none", repeat: -1, paused: true })], { pauseOnHover: true });

  const tabs = page.querySelector("[role='tablist']");
  track(gsap.from(tabs.children, { y: 18, opacity: 0, stagger: .045, duration: .6, ease: "power3.out", scrollTrigger: trigger(tabs) }));
  select("[data-ds-accordion]").forEach((row, index) => track(gsap.from(row, { y: 18, opacity: 0, duration: .65, delay: index % 3 * .045, ease: "power3.out", scrollTrigger: trigger(row) })));

  const rings = page.querySelector("[data-ds-closing-rings]");
  loops(rings.closest("section"), [gsap.to(rings, { scale: 1.1, opacity: .45, duration: 4.5, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true })]);
  const services = select("[data-ds-service]").map(link => link.parentElement);
  track(gsap.from(services, { y: 24, opacity: 0, stagger: .08, duration: .7, ease: "power3.out", scrollTrigger: trigger(services[0].parentElement) }));
}
