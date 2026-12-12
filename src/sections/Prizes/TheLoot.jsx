import { motion } from 'framer-motion';

const LOOT_ITEMS = [
  {
    code: '01 // PODIUM & TRACKS',
    badge: 'AMOUNTS TBA',
    title: 'Winner / Runner-Up / Special Categories',
    description:
      'Top squads across overall standings and special category distinctions will earn official heist honors and rewards once prize tiers are finalized.',
  },
  {
    code: '02 // ALL BUILDERS',
    badge: 'INCLUDED',
    title: 'Perks for All Participants',
    description:
      'Every competing team receives access to hackathon resources, community perks, and curated event goodies for taking on the operation.',
  },
  {
    code: '03 // RECOGNITION',
    badge: 'OFFICIAL',
    title: 'Certificates',
    description:
      'Verified certificates of participation and achievement issued jointly by MLSC VIT Pune and MLSC CCOEW Pune.',
  },
];

/**
 * Section 02 — The Loot (src/sections/Prizes/)
 * Prizes and rewards overview without publishing unconfirmed prize amounts.
 */
export default function TheLoot({ reducedMotion }) {
  return (
    <section
      className="heist-section heist-section--alt"
      aria-labelledby="loot-heading"
    >
      <div className="heist-container">
        <div className="heist-section__head heist-section__head--split">
          <div>
            <span className="heist-kicker">SECTION 02 // PRIZES &amp; REWARDS</span>
            <h2 id="loot-heading" className="heist-title">
              THE <span className="heist-title__red">LOOT</span>
            </h2>
          </div>

          <p className="heist-notice">
            <strong>CLASSIFICATION NOTICE:</strong> Prizes and rewards are being
            finalized. Official amounts will not be published until formally
            confirmed.
          </p>
        </div>

        <div className="heist-grid-3">
          {LOOT_ITEMS.map((item, idx) => (
            <motion.article
              key={item.code}
              className="heist-card heist-card--loot"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: reducedMotion ? 0 : idx * 0.08 }}
            >
              <div className="heist-card__bar" aria-hidden="true" />
              <div className="heist-card__top-row">
                <span className="heist-card__tag">{item.code}</span>
                <span className="heist-pill">{item.badge}</span>
              </div>
              <h3 className="heist-card__title">{item.title}</h3>
              <p className="heist-body">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
