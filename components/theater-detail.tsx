import { EditorialImage } from "@/components/editorial-image"
import Link from "next/link"
import { CONTACT } from "@/lib/site"
import type { SOLUTIONS } from "@/lib/solutions"
import styles from "./theater-detail.module.css"

type Solution = (typeof SOLUTIONS)[number]

export function TheaterDetail({ solution }: { solution: Solution }) {
  const inquiry = `/contact?intent=new_project&service=${encodeURIComponent(solution.title)}`

  return (
    <article className={styles.page}>
      <section className={`${styles.wrap} ${styles.hero}`}>
        <div>
          <p className={styles.breadcrumb}><Link href="/services">Solutions</Link> / {solution.title}</p>
          <h1>{solution.title}</h1>
          <p className={styles.lead}>{solution.summary}</p>
        </div>
        <figure className={styles.cinemaStage}>
          <EditorialImage name="cinema" priority sizes="(min-width: 864px) 54vw, 100vw"
            alt="Warm cove lighting above two rows of leather seats facing a widescreen mountain sunset" />
          <figcaption>AI design concept · Private cinema</figcaption>
        </figure>
      </section>

      <section className={`${styles.wrap} ${styles.editorial}`}>
        <div className={styles.editorialIntro}>
          <h2>What this is for</h2>
          <p>{solution.body}</p>
        </div>
        <ul className={styles.capList}>
          {solution.outcomes.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className={`${styles.wrap} ${styles.scopes}`} aria-label="Scope options">
        <div className={styles.scopeGrid}>
          <article className={styles.scopeCard}>
            <h2>One improvement</h2>
            <p className={styles.scopeSub}>A focused scope</p>
            <p className={styles.scopeDesc}>{solution.small}</p>
          </article>
          <article className={`${styles.scopeCard} ${styles.scopeCardOffset}`}>
            <h2>Whole property</h2>
            <p className={styles.scopeSub}>The same backbone</p>
            <p className={styles.scopeDesc}>{solution.whole}</p>
          </article>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.closing}`}>
        <div className={styles.closingPanel}>
          <p className={styles.closingCopy}>
            The rooms stay simple to live in. <Link href="/care">ELITE Care</Link> is how they stay that way after install.
          </p>
          <div className={styles.actions}>
            <Link className={`${styles.btn} ${styles.btnPrimary}`} href={inquiry}>Start a project inquiry</Link>
            <a className={`${styles.btn} ${styles.btnSecondary}`} href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          </div>
        </div>
      </section>
    </article>
  )
}
