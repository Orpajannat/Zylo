import gsap from "gsap";

export function animateOdooSections(page,{track,loops}) {
  const select=selector=>Array.from(page.querySelectorAll(selector));
  const trigger=element=>({trigger:element,start:"top 91%",toggleActions:"play none none none"});
  select("[data-od-section]").forEach(section=>{
    const words=section.querySelectorAll("[data-od-word]");
    if(words.length)track(gsap.from(words,{yPercent:110,opacity:0,duration:.85,stagger:.035,ease:"power4.out",scrollTrigger:trigger(section)}));
  });
  select("[data-od-eyebrow-line]").forEach(line=>track(gsap.from(line,{scaleX:0,duration:.85,ease:"power3.out",scrollTrigger:trigger(line)})));
  select("[data-od-section] [data-od-reveal]").filter(element=>!element.closest("[data-od-step]")).forEach(element=>track(gsap.from(element,{y:24,opacity:0,duration:.75,ease:"power3.out",scrollTrigger:trigger(element)})));
  const outcomes=page.querySelector("[data-od-outcomes]");
  track(gsap.from(outcomes.children,{y:22,opacity:0,stagger:.08,duration:.75,ease:"power3.out",scrollTrigger:trigger(outcomes)}));

  select("[data-od-card]").forEach(card=>{
    const siblings=Array.from(card.parentElement.children).filter(element=>element.hasAttribute("data-od-card"));
    const timeline=gsap.timeline({delay:siblings.indexOf(card)*.07,scrollTrigger:trigger(card)});
    timeline.from(card,{y:32,opacity:0,scale:.97,duration:.8,ease:"power3.out"});
    const paths=card.querySelectorAll("[data-od-draw]"),nodes=card.querySelectorAll("[data-od-node]");
    if(paths.length)timeline.from(paths,{strokeDasharray:1,strokeDashoffset:1,duration:1,stagger:.08,ease:"power2.inOut"},.2);
    if(nodes.length)timeline.from(nodes,{scale:.6,opacity:0,transformOrigin:"50% 50%",duration:.6,stagger:.08,ease:"back.out(1.3)"},.25);
    if(card.tagName==="ARTICLE")timeline.from(card.querySelectorAll("li"),{x:-12,opacity:0,duration:.55,stagger:.07,ease:"power2.out"},.25);
    track(timeline);
  });
  select("[data-od-step]").forEach(step=>{
    const timeline=gsap.timeline({scrollTrigger:trigger(step)});
    timeline.from(step.querySelector("[data-od-step-dot]"),{scale:0,duration:.5,ease:"back.out(1.5)"});
    timeline.from(step.querySelector("h3"),{x:-16,opacity:0,duration:.65,ease:"power3.out"},.05);
    timeline.from(step.querySelectorAll("p"),{y:16,opacity:0,stagger:.08,duration:.65,ease:"power3.out"},.15);
    track(timeline);
  });
  const roadmap=page.querySelector("[data-od-delivery-visual]");
  track(gsap.from(roadmap,{y:28,opacity:0,duration:.85,ease:"power3.out",scrollTrigger:trigger(roadmap)}));
  gsap.fromTo(page.querySelector("[data-od-delivery-line]"),{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:page.querySelector("[data-od-delivery]"),start:"top 40%",end:"bottom 65%",scrub:.8}});
  const tabs=page.querySelector("[role='tablist']");
  track(gsap.from(tabs.children,{y:18,opacity:0,stagger:.055,duration:.6,ease:"power3.out",scrollTrigger:trigger(tabs)}));
  const summary=page.querySelector("[data-od-readiness-summary]");
  track(gsap.from(summary,{y:28,scale:.97,opacity:0,duration:.85,ease:"power3.out",scrollTrigger:trigger(summary)}));
  select("[data-od-accordion]").forEach((row,index)=>track(gsap.from(row,{y:18,opacity:0,duration:.65,delay:index%3*.045,ease:"power3.out",scrollTrigger:trigger(row)})));
  const rings=page.querySelector("[data-od-closing-rings]");
  loops(rings.closest("section"),[gsap.to(rings,{scale:1.1,opacity:.45,duration:4.5,repeat:-1,yoyo:true,ease:"sine.inOut",paused:true})]);
  const contact=page.querySelector("[data-od-contact-card]");
  track(gsap.from(contact,{y:30,scale:.97,opacity:0,duration:.85,ease:"power3.out",scrollTrigger:trigger(contact)}));
  const services=select("[data-od-service]").map(link=>link.parentElement);
  track(gsap.from(services,{y:24,opacity:0,stagger:.08,duration:.7,ease:"power3.out",scrollTrigger:trigger(services[0].parentElement)}));
}
