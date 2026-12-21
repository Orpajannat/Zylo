import Image from "next/image";
import Link from "next/link";
import { technicalPartners } from "./strategyData";
import { Icon } from "./StrategyUI";
import styles from "./PartnerStrip.module.css";

export default function PartnerStrip({ displayClass, paused, onToggleMotion }) {
  return <div data-ds-partner-row className={styles.strip}>
    <div className={styles.heading}>
      <div><p className={styles.eyebrow}>Technology ecosystem</p><h3 className={`${displayClass} ${styles.title}`}>Our technical partners</h3></div>
      <Link href="/our-partners" className={styles.link}>Meet the ecosystem<Icon className="size-4 shrink-0" /></Link>
    </div>
    <div data-ds-partner-window id="data-strategy-partner-logos" className={styles.window}>
      <div data-ds-partner-track className={styles.track}>
        {[0, 1].map(copy => <ul key={copy} data-ds-partner-group aria-label={copy === 0 ? "Technology partners" : undefined} aria-hidden={copy === 1 ? true : undefined} className={`${styles.group} ${copy === 1 ? styles.repeat : ""}`}>
          {technicalPartners.map(partner => <li key={partner.name} className={styles.logo}><Image src={partner.image} alt={copy === 0 ? partner.name : ""} width={148} height={56} sizes="(max-width: 639px) 118px, 148px" className={styles.image} /></li>)}
        </ul>)}
      </div>
    </div>
    <div className={styles.footer}>
      <p>{technicalPartners.length} partners. One connected ecosystem.</p>
      <button type="button" aria-label={paused ? "Resume partner logos" : "Pause partner logos"} aria-pressed={paused} aria-controls="data-strategy-partner-logos" onClick={onToggleMotion} className={styles.pause}>
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-3">{paused ? <path d="m5 3 8 5-8 5V3Z" /> : <path d="M4 3h3v10H4V3Zm5 0h3v10H9V3Z" />}</svg>{paused ? "Resume logos" : "Pause logos"}
      </button>
    </div>
  </div>;
}
