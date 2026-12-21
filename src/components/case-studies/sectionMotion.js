import gsap from "gsap";

export function animateCaseStudies(page,{track,loops}) {
  const select=selector=>Array.from(page.querySelectorAll(selector));
  const trigger=element=>({trigger:element,start:"top 91%",toggleActions:"play none none none"});
  const hero=page.querySelector("[data-cs-hero]");
  track(gsap.from(hero.querySelectorAll("[data-cs-word]"),{yPercent:110,opacity:0,stagger:.07,duration:1,ease:"power4.out"}));
  track(gsap.from(hero.querySelectorAll("[data-cs-reveal]"),{y:24,opacity:0,stagger:.08,duration:.85,delay:.1,ease:"power3.out"}));
  track(gsap.from(hero.querySelector("[data-cs-hero-art]"),{y:28,scale:.98,opacity:0,duration:1,delay:.2,ease:"power3.out"}));
  loops(hero,[gsap.to(hero.querySelector("[data-cs-pulse]"),{opacity:.4,duration:1.8,repeat:-1,yoyo:true,ease:"sine.inOut",paused:true})]);
  select("[data-cs-eyebrow-line]").forEach(line=>track(gsap.from(line,{scaleX:0,duration:.85,ease:"power3.out",scrollTrigger:trigger(line)})));
  const intro=page.querySelector("[data-cs-work-intro]");
  track(gsap.from(intro.querySelectorAll("[data-cs-reveal]"),{y:24,opacity:0,stagger:.1,duration:.8,ease:"power3.out",scrollTrigger:trigger(intro)}));
  select("[data-cs-index]").forEach((card,index)=>{
    const timeline=gsap.timeline({delay:index*.065,scrollTrigger:trigger(card)});
    timeline.from(card,{y:28,opacity:0,duration:.75,ease:"power3.out"});
    timeline.from(card.querySelector("[data-cs-index-visual]"),{scale:.94,opacity:0,duration:.7,ease:"power3.out"},.15);
    track(timeline);
  });
  select("[data-cs-study]").forEach(section=>{
    track(gsap.from(section.querySelectorAll("[data-cs-word]"),{yPercent:110,opacity:0,duration:.85,stagger:.035,ease:"power4.out",scrollTrigger:trigger(section)}));
    track(gsap.from(section.querySelector("[data-cs-study-header]"),{y:16,opacity:0,duration:.7,ease:"power3.out",scrollTrigger:trigger(section)}));
    section.querySelectorAll("[data-cs-copy],[data-cs-narrative]").forEach(element=>track(gsap.from(element,{y:20,opacity:0,duration:.75,ease:"power3.out",scrollTrigger:trigger(element)})));
    const signal=section.querySelector("[data-cs-signal]");
    const signalTimeline=gsap.timeline({scrollTrigger:trigger(signal)});
    signalTimeline.from(signal,{y:20,opacity:0,duration:.7,ease:"power3.out"});
    signalTimeline.from(signal.querySelector("[data-cs-signal-value]"),{yPercent:25,opacity:0,duration:.75,ease:"power3.out"},.12);
    track(signalTimeline);
    const visual=section.querySelector("[data-cs-visual]");
    const preview=gsap.timeline({scrollTrigger:trigger(visual)});
    preview.from(visual,{y:32,scale:.98,opacity:0,duration:.85,ease:"power3.out"});
    preview.from(section.querySelector("[data-cs-screen]"),{clipPath:"inset(0% 0% 100% 0% round 8px)",duration:1.05,ease:"power3.inOut"},.15);
    preview.from(section.querySelectorAll("[data-cs-tool]"),{y:10,opacity:0,stagger:.065,duration:.55,ease:"power3.out"},.4);
    track(preview);
    const outcomes=section.querySelector("[data-cs-outcomes]");
    track(gsap.from(outcomes.children,{y:22,opacity:0,stagger:.1,duration:.7,ease:"power3.out",scrollTrigger:trigger(outcomes)}));
    gsap.fromTo(section.querySelector("[data-cs-rule]"),{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:section,start:"top 70%",end:"bottom 70%",scrub:.8}});
  });
  const cta=page.querySelector("[data-cs-cta]");
  track(gsap.from(cta.querySelectorAll("[data-cs-word]"),{yPercent:110,opacity:0,stagger:.04,duration:.9,ease:"power4.out",scrollTrigger:trigger(cta)}));
  track(gsap.from(cta.querySelectorAll("[data-cs-reveal]"),{y:22,opacity:0,duration:.8,ease:"power3.out",scrollTrigger:trigger(cta)}));
  const contact=cta.querySelector("[data-cs-contact-card]");
  track(gsap.from(contact,{y:28,scale:.97,opacity:0,duration:.85,ease:"power3.out",scrollTrigger:trigger(contact)}));
  loops(cta,[gsap.to(cta.querySelector("[data-cs-cta-rings]"),{scale:1.1,opacity:.45,duration:4.8,repeat:-1,yoyo:true,ease:"sine.inOut",paused:true})]);
}
