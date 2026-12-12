import { useState } from 'react';
import { motion } from 'framer-motion';
import { CREW_GROUPS } from './data/crew.js';

function SocialIcon({ type }) {
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

/**
 * Section 03 — The Crew (src/sections/Team/)
 * Organising team from both communities, grouped by community with optional social links.
 */
export default function TheCrew({ reducedMotion }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'vit-pune' | 'ccoew-pune'

  const visibleGroups =
    filter === 'all'
      ? CREW_GROUPS
      : CREW_GROUPS.filter((group) => group.id === filter);

  return (
    <section
      className="heist-section"
      aria-labelledby="crew-heading"
    >
      <div className="heist-container">
        <div className="heist-section__head heist-section__head--split">
          <div>
            <span className="heist-kicker">SECTION 03 // THE ORGANISERS</span>
            <h2 id="crew-heading" className="heist-title">
              THE <span className="heist-title__red">CREW</span>
            </h2>
            <p className="heist-subtitle">
              The organising team from both communities.
            </p>
          </div>

          <div className="crew-filter" role="tablist" aria-label="Filter crew by community">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`crew-filter__btn ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Communities
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'vit-pune'}
              className={`crew-filter__btn ${filter === 'vit-pune' ? 'is-active' : ''}`}
              onClick={() => setFilter('vit-pune')}
            >
              MLSC VIT Pune
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'ccoew-pune'}
              className={`crew-filter__btn ${filter === 'ccoew-pune' ? 'is-active' : ''}`}
              onClick={() => setFilter('ccoew-pune')}
            >
              MLSC CCOEW Pune
            </button>
          </div>
        </div>

        <div className="crew-groups">
          {visibleGroups.map((group) => (
            <div key={group.id} className="crew-group">
              <div className="crew-group__header">
                <div>
                  <h3 className="crew-group__title">{group.community}</h3>
                  <p className="crew-group__sub">{group.institution}</p>
                </div>
                <span className="heist-pill">{group.members.length} SLOTS</span>
              </div>

              <div className="crew-grid">
                {group.members.map((member, idx) => (
                  <motion.article
                    key={member.id}
                    className="crew-card"
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.45, delay: reducedMotion ? 0 : idx * 0.06 }}
                  >
                    <div className="crew-card__photo-wrap">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={`${member.name} — ${member.role}`}
                          className="crew-card__photo"
                          loading="lazy"
                        />
                      ) : (
                        <div className="crew-card__placeholder" aria-hidden="true">
                          <svg
                            viewBox="0 0 48 48"
                            width="36"
                            height="36"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <circle cx="24" cy="17" r="8" />
                            <path d="M10 40c0-7.5 6.3-12 14-12s14 4.5 14 12" />
                          </svg>
                          <span>PHOTO SLOT</span>
                        </div>
                      )}
                      <span className="crew-card__badge">{group.community}</span>
                    </div>

                    <div className="crew-card__body">
                      <h4 className="crew-card__name">{member.name}</h4>
                      <p className="crew-card__role">{member.role}</p>

                      {member.socials && (
                        <div className="crew-card__socials">
                          {member.socials.github && (
                            <a
                              href={member.socials.github}
                              target="_blank"
                              rel="noreferrer"
                              className="crew-card__social-link"
                              aria-label={`${member.name} GitHub`}
                            >
                              <SocialIcon type="github" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {member.socials.linkedin && (
                            <a
                              href={member.socials.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              className="crew-card__social-link"
                              aria-label={`${member.name} LinkedIn`}
                            >
                              <SocialIcon type="linkedin" />
                              <span>LinkedIn</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
