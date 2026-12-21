import gsap from "gsap";

export function animatePartnerSections(page,{track,loops}) {
  const select=selector=>Array.from(page.querySelectorAll(selector));
  const trigger=element=>({trigger:element,start:"top 91%",toggleActions:"play none none none"});
  const hero=page.querySelector("[data-op-hero]");
  track(gsap.from(hero.querySelectorAll("[data-op-word]"),{yPercent:110,opacity:0,duration:1,stagger:.08,ease:"power4.out"}));
  track(gsap.from(hero.querySelectorAll("[data-op-reveal]"),{y:24,opacity:0,duration:.85,stagger:.08,delay:.1,ease:"power3.out"}));
  const heroVisual=hero.querySelector("[data-op-hero-visual]");
  const heroTimeline=gsap.timeline();
  heroTimeline.from(heroVisual,{y:28,opacity:0,duration:1,delay:.2,ease:"power3.out"});
  heroTimeline.from(hero.querySelector("[data-op-hero-photo]"),{clipPath:"inset(0% 0% 100% 0% round 8px)",duration:1,ease:"power3.inOut"},.2);
  track(heroTimeline);
  loops(hero,[gsap.to(hero.querySelector("[data-op-pulse]"),{opacity:.4,duration:1.8,repeat:-1,yoyo:true,ease:"sine.inOut",paused:true})]);
  const logoWindow=hero.querySelector("[data-op-logo-window]");
  loops(logoWindow,[gsap.fromTo(hero.querySelector("[data-op-logo-track]"),{xPercent:0},{xPercent:-50,duration:42,ease:"none",repeat:-1,paused:true})],{pauseOnHover:true});
  select("[data-op-eyebrow-line]").forEach(line=>track(gsap.from(line,{scaleX:0,duration:.85,ease:"power3.out",scrollTrigger:trigger(line)})));
  select("[data-op-category]").forEach((card,index)=>{
    const timeline=gsap.timeline({delay:index*.065,scrollTrigger:trigger(card)});
    timeline.from(card,{y:24,opacity:0,duration:.75,ease:"power3.out"});
    timeline.from(card.querySelector("svg"),{scale:.7,duration:.65,ease:"back.out(1.3)"},.1);
    track(timeline);
  });
  const directory=page.querySelector("[data-op-directory]");
  track(gsap.from(directory.querySelectorAll("[data-op-reveal]"),{y:24,opacity:0,duration:.8,ease:"power3.out",scrollTrigger:trigger(directory)}));
  const filters=directory.querySelector("[data-op-filter-bar]");
  track(gsap.from(filters.querySelectorAll("[data-op-filter]"),{y:16,opacity:0,duration:.6,stagger:.055,ease:"power3.out",scrollTrigger:trigger(filters)}));
  const why=page.querySelector("[data-op-why]");
  track(gsap.from(why.querySelectorAll("[data-op-word]"),{yPercent:110,opacity:0,duration:.85,stagger:.035,ease:"power4.out",scrollTrigger:trigger(why)}));
  why.querySelectorAll("[data-op-reveal]").forEach(element=>track(gsap.from(element,{y:22,opacity:0,duration:.75,ease:"power3.out",scrollTrigger:trigger(element)})));
  select("[data-op-benefit]").forEach((card,index)=>{
    const timeline=gsap.timeline({delay:index%2*.075,scrollTrigger:trigger(card)});
    timeline.from(card,{y:26,opacity:0,duration:.75,ease:"power3.out"});
    timeline.from(card.querySelector("svg"),{scale:.65,rotation:-10,duration:.65,ease:"back.out(1.3)"},.1);
    track(timeline);
  });
  const map=why.querySelector("[data-op-collaboration-map]");
  const mapTimeline=gsap.timeline({scrollTrigger:trigger(map)});
  mapTimeline.from(map,{y:20,opacity:0,duration:.75,ease:"power3.out"});
  mapTimeline.from(map.querySelectorAll("[data-op-draw]"),{strokeDasharray:1,strokeDashoffset:1,autoRound:false,duration:.9,stagger:.1,ease:"power2.inOut"},.15);
  mapTimeline.from(map.querySelectorAll("[data-op-map-node]"),{y:8,opacity:0,duration:.6,stagger:.08,ease:"power3.out"},.15);
  track(mapTimeline);
  loops(map,[gsap.to(map.querySelectorAll("[data-op-flow-line]"),{strokeDashoffset:-.96,autoRound:false,duration:8,repeat:-1,ease:"none",paused:true})]);
  const cta=page.querySelector("[data-op-cta]");
  track(gsap.from(cta.querySelectorAll("[data-op-word]"),{yPercent:110,opacity:0,duration:.9,stagger:.035,ease:"power4.out",scrollTrigger:trigger(cta)}));
  track(gsap.from(cta.querySelectorAll("[data-op-reveal]"),{y:22,opacity:0,duration:.8,ease:"power3.out",scrollTrigger:trigger(cta)}));
  const contact=cta.querySelector("[data-op-contact-card]");
  track(gsap.from(contact,{y:28,scale:.97,opacity:0,duration:.85,ease:"power3.out",scrollTrigger:trigger(contact)}));
  loops(cta,[gsap.to(cta.querySelector("[data-op-closing-rings]"),{scale:1.1,opacity:.45,duration:4.8,repeat:-1,yoyo:true,ease:"sine.inOut",paused:true})]);
}
