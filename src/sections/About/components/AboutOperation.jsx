import { useState } from 'react';
import { motion } from 'framer-motion';

const BUILD_PILLARS = [
  {
    code: '01 // RECONNAISSANCE',
    title: 'Map Broken Repositories',
    description:
      'Build agents that ingest unfamiliar codebases, parse dependency graphs, and locate hidden failure points across files.',
  },
  {
    code: '02 // DIAGNOSIS',
    title: 'Isolate Root Causes',
    description:
      'Use reverse engineering and automated reasoning to trace broken logic, failing tests, and misconfigured pipelines.',
  },
  {
    code: '03 // PATCHING',
    title: 'Engineer Autonomous Fixes',
    description:
      'Generate targeted, surgical code repairs that resolve defects without breaking surrounding modules or architecture.',
  },
  {
    code: '04 // VERIFICATION',
    title: 'Validate Under Pressure',
    description:
      'Prove every patch against real test suites and live constraints so the restored repository runs cleanly end-to-end.',
  },
];

const COMMUNITIES = [
  {
    tag: 'COMMUNITY 01',
    name: 'MLSC VIT Pune',
    college: 'Vishwakarma Institute of Technology, Pune',
    logoPath: '', // e.g. '/brand/mlsc-vit.png' once the logo is in /public
    fallbackLabel: 'MLSC\nVIT PUNE',
    description:
      'The Microsoft Learn Student Club at VIT Pune—bringing together systems builders, problem solvers, and hands-on developer culture.',
  },
  {
    tag: 'COMMUNITY 02',
    name: 'MLSC CCOEW Pune',
    college: 'Cummins College of Engineering for Women, Pune',
    logoPath: '', // e.g. '/brand/mlsc-ccoew.png' once the logo is in /public
    fallbackLabel: 'MLSC\nCCOEW PUNE',
    description:
      'The Microsoft Learn Student Club at CCOEW Pune—driving inclusive technical leadership, engineering craft, and collaborative innovation.',
  },
];

function CommunityLogo({ logoPath, fallbackLabel, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="heist-org-card__logo">
      {logoPath && !failed ? (
        <img
          src={logoPath}
          alt={alt}
          onError={() => setFailed(true)}
        />
      ) : (
        <span>{fallbackLabel}</span>
      )}
    </div>
  );
}

/**
 * Hero + "About the Operation" (shown after the cash reveal in About.jsx)
 * Matches the live site's Bebas Neue + red-box "MONEY HEIST" typography,
 * dark crimson/charcoal cards, and all requested operation details.
 */
export default function AboutOperation({ isRevealed, reducedMotion }) {
  return (
    <>
      {/* Hero Banner matching #home's MONEY HEIST white + red box heading */}
      <section id="about-hero" className="about-hero" aria-labelledby="about-hero-title">
        <div className="about-hero__glow" aria-hidden="true" />
        <div className="about-hero__inner">
          <motion.p
            className="about-hero-eyebrow"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>VIT &times; CCOEW PRESENTS</span>
            <span className="about-hero-eyebrow-line" aria-hidden="true" />
          </motion.p>

          <motion.h2
            id="about-hero-title"
            className="about-hero-title"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="about-hero-title-row">
              <span className="about-hero-title-primary">ABOUT</span>
              <span className="about-hero-title-heist">US</span>
            </span>
            <span className="about-hero-title-sub">CODE HEIST &middot; THE OPERATION</span>
          </motion.h2>

          <motion.p
            className="about-hero-tagline"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            A 24-hour reverse-engineering &amp; AI-agent hackathon where student teams
            infiltrate intentionally broken repositories and engineer autonomous fixes.
          </motion.p>

          <motion.div
            className="about-hero-stats"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about-hero-stat">
              <span className="about-hero-stat__label">DURATION</span>
              <span className="about-hero-stat__value">24 Hours</span>
            </div>
            <div className="about-hero-stat">
              <span className="about-hero-stat__label">TEAM SIZE</span>
              <span className="about-hero-stat__value">2 &ndash; 4 Members</span>
            </div>
            <div className="about-hero-stat">
              <span className="about-hero-stat__label">CORE FOCUS</span>
              <span className="about-hero-stat__value">Reverse Engg + AI Agents</span>
            </div>
            <div className="about-hero-stat">
              <span className="about-hero-stat__label">ORGANISERS</span>
              <span className="about-hero-stat__value">MLSC VIT &times; CCOEW</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 01 — About the Operation */}
      <section
        id="about-operation"
        className="heist-section"
        aria-labelledby="about-operation-heading"
      >
        <div className="heist-container">
          <div className="heist-section__head">
            <span className="heist-kicker">SECTION 01 // BRIEFING</span>
            <h2 id="about-operation-heading" className="heist-title">
              ABOUT THE <span className="heist-title__red">OPERATION</span>
            </h2>
            <p className="heist-subtitle">
              What the hackathon is, who it is built for, and why reverse engineering
              plus AI agents form the core of CODE HEIST.
            </p>
          </div>

          {/* What / Who / Why + Mission Statement + Eligibility */}
          <div className="about-brief-grid">
            <motion.article
              className="heist-dossier"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55 }}
            >
              <span className="heist-card__tag">MISSION BRIEF // THE WHY</span>
              <h3 className="heist-dossier__heading">
                Fixing What Was Intentionally Broken
              </h3>
              <p className="heist-body">
                <strong>CODE HEIST</strong> flips the traditional hackathon format.
                Instead of building from empty boilerplate, teams receive{' '}
                <strong>intentionally broken repositories</strong> packed with
                obscure bugs, failing workflows, and architectural traps.
              </p>
              <p className="heist-body">
                Built for college developers, AI builders, and systems thinkers, it
                exists to test real engineering depth: combining{' '}
                <strong>reverse engineering</strong> with{' '}
                <strong>autonomous AI agents</strong> that can read, reason, and
                ship reliable code repairs.
              </p>

              <blockquote className="heist-mission-quote">
                <span className="heist-mission-quote__label">MISSION STATEMENT</span>
                &ldquo;Dissect the broken. Engineer the intelligent. Prove that your
                code—and your agents—can survive real-world software chaos.&rdquo;
              </blockquote>
            </motion.article>

            <motion.div
              className="about-side-stack"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <article className="heist-card">
                <div className="heist-card__bar" aria-hidden="true" />
                <span className="heist-card__tag">PARTICIPATION &amp; SQUAD RULES</span>
                <h3 className="heist-card__title">Who Can Participate</h3>
                <ul className="heist-list">
                  <li>
                    <strong>Open to Student Innovators:</strong> Undergraduate and
                    student builders passionate about AI, debugging, security, and
                    software engineering.
                  </li>
                  <li>
                    <strong>Squad Size (Tentative):</strong> Teams of{' '}
                    <strong>2 to 4 members</strong> (final eligibility details
                    confirmed alongside official registration).
                  </li>
                  <li>
                    <strong>Cross-Campus Collaboration:</strong> Form squads across
                    disciplines—backend, DevOps, security, and AI tooling.
                  </li>
                </ul>
              </article>

              <article className="heist-card">
                <div className="heist-card__bar" aria-hidden="true" />
                <span className="heist-card__tag">WHY REVERSE ENGINEERING?</span>
                <h3 className="heist-card__title">Beyond Prompting</h3>
                <p className="heist-body">
                  Modern engineers spend far more time understanding and rescuing
                  existing systems than writing greenfield demos. CODE HEIST rewards
                  precision, telemetry, and disciplined automated patching.
                </p>
              </article>
            </motion.div>
          </div>

          {/* What Participants Will Build */}
          <div className="heist-subblock">
            <div className="heist-subblock__head">
              <span className="heist-kicker">THE DELIVERABLE</span>
              <h3 className="heist-subheading">
                WHAT PARTICIPANTS WILL BUILD: AI AGENTS THAT FIND &amp; FIX BROKEN REPOS
              </h3>
            </div>

            <div className="heist-grid-4">
              {BUILD_PILLARS.map((item, idx) => (
                <motion.article
                  key={item.code}
                  className="heist-card"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: reducedMotion ? 0 : idx * 0.06 }}
                >
                  <div className="heist-card__bar" aria-hidden="true" />
                  <span className="heist-card__tag">{item.code}</span>
                  <h4 className="heist-card__title">{item.title}</h4>
                  <p className="heist-body">{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* The Two Organising Communities */}
          <div className="heist-subblock">
            <div className="heist-subblock__head">
              <span className="heist-kicker">THE ALLIANCE</span>
              <h3 className="heist-subheading">
                THE TWO ORGANISING COMMUNITIES
              </h3>
            </div>

            <div className="heist-orgs-grid">
              {COMMUNITIES.map((org, idx) => (
                <motion.article
                  key={org.name}
                  className="heist-org-card"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: reducedMotion ? 0 : idx * 0.08 }}
                >
                  <div className="heist-org-card__top">
                    <div>
                      <span className="heist-card__tag">{org.tag}</span>
                      <h4 className="heist-org-card__name">{org.name}</h4>
                      <p className="heist-org-card__college">{org.college}</p>
                    </div>
                    <CommunityLogo
                      logoPath={org.logoPath}
                      fallbackLabel={org.fallbackLabel}
                      alt={`${org.name} logo`}
                    />
                  </div>
                  <p className="heist-body">{org.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
