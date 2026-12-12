import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Opening screen reproducing the exact reference composition:
 * - Dark black studio scene with dramatic crimson glow on the left
 * - "— VIT × CCOEW PRESENTS —" header
 * - Thin red rope extending from the top edge into a small red loop/hook
 * - Tilted stacked bundle of $100 bills with red currency band
 * - "THE STORY BEHIND THE HEIST", bordered red-tinted "CLICK TO REVEAL" button, and downward arrow
 */
export default function CashReveal({ onRevealComplete, reducedMotion }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'descending'
  const completedRef = useRef(false);

  useEffect(() => {
    if (phase !== 'descending') return undefined;

    const durationMs = reducedMotion ? 380 : 1200;
    const timer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onRevealComplete();
      }
    }, durationMs);

    return () => window.clearTimeout(timer);
  }, [phase, reducedMotion, onRevealComplete]);

  const handleTrigger = () => {
    if (phase !== 'idle') return;
    setPhase('descending');
  };

  const isDescending = phase === 'descending';

  return (
    <motion.div
      className="cash-curtain"
      initial={{ opacity: 1, backgroundColor: '#050203' }}
      animate={
        isDescending
          ? {
              backgroundColor: '#0b0b0d',
              opacity: reducedMotion ? 0 : [1, 1, 0],
            }
          : { opacity: 1, backgroundColor: '#050203' }
      }
      transition={
        reducedMotion
          ? { duration: 0.35, ease: 'easeOut' }
          : {
              backgroundColor: { duration: 0.9, delay: 0.25, ease: [0.4, 0, 0.2, 1] },
              opacity: { duration: 1.15, times: [0, 0.78, 1], ease: 'easeInOut' },
            }
      }
      aria-label="Opening sequence for Code Heist About Us"
    >
      {/* Left-concentrated dramatic crimson glow + subtle film texture */}
      <motion.div
        className="cash-curtain__backdrop"
        aria-hidden="true"
        animate={{ opacity: isDescending ? 0 : 1 }}
        transition={{
          duration: reducedMotion ? 0.25 : 0.85,
          delay: reducedMotion ? 0 : 0.2,
          ease: 'easeOut',
        }}
      />
      <motion.div
        className="cash-curtain__grain"
        aria-hidden="true"
        animate={{ opacity: isDescending ? 0 : 0.32 }}
        transition={{ duration: 0.6 }}
      />

      {/* Top presenter mark matching reference: — VIT × CCOEW PRESENTS — */}
      <motion.div
        className="cash-curtain__presents"
        animate={isDescending ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        aria-hidden="true"
      >
        <span className="cash-curtain__presents-line" />
        <span className="cash-curtain__presents-text">VIT &times; CCOEW PRESENTS</span>
        <span className="cash-curtain__presents-line" />
      </motion.div>

      <button
        type="button"
        className="cash-curtain__trigger"
        onClick={handleTrigger}
        disabled={isDescending}
        aria-label="Click to reveal the story behind Code Heist"
      >
        {/* Suspended Rope + Tilted $100 Stack Rig */}
        <motion.div
          className="cash-rig"
          initial={{ y: 0, filter: 'blur(0px)' }}
          animate={
            isDescending
              ? reducedMotion
                ? { opacity: 0 }
                : {
                    y: '116vh',
                    filter: ['blur(0px)', 'blur(1.8px)', 'blur(0px)'],
                  }
              : { y: 0, filter: 'blur(0px)' }
          }
          transition={
            reducedMotion
              ? { duration: 0.3, ease: 'easeOut' }
              : {
                  y: { duration: 1.02, ease: [0.65, 0, 0.35, 1] },
                  filter: { duration: 1.02, times: [0, 0.45, 1], ease: 'easeInOut' },
                }
          }
        >
          {/* Thin red rope anchored well above top viewport edge */}
          <span className="cash-rig__rope" aria-hidden="true" />

          {/* Subtle ambient glow behind the suspended bill stack */}
          <motion.span
            className="cash-rig__glow"
            aria-hidden="true"
            animate={
              isDescending
                ? { opacity: 0 }
                : reducedMotion
                  ? { opacity: 0.7 }
                  : { opacity: [0.55, 0.85, 0.55] }
            }
            transition={
              isDescending
                ? { duration: 0.5, ease: 'easeOut' }
                : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }
          />

          {/* Crisp stylized stacked $100 bundle matching reference artwork */}
          <motion.svg
            className="cash-rig__bundle-svg"
            viewBox="0 0 180 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            animate={
              isDescending || reducedMotion
                ? undefined
                : { rotate: [-0.6, 0.8, -0.6] }
            }
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <defs>
              <linearGradient id="billFaceGrad" x1="40" y1="55" x2="145" y2="255" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E6DBC4" />
                <stop offset="55%" stopColor="#CFC2A6" />
                <stop offset="100%" stopColor="#B8A98A" />
              </linearGradient>
              <linearGradient id="bandRedGrad" x1="36" y1="145" x2="145" y2="165" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D61322" />
                <stop offset="50%" stopColor="#F01D2D" />
                <stop offset="100%" stopColor="#B30D19" />
              </linearGradient>
            </defs>

            {/* Small red loop/hook connecting rope to top edge of bundle */}
            <path
              d="M90 6 C86 14, 83 22, 87 28 C90 32, 95 29, 93 23 C91 18, 86 17, 83 22"
              stroke="#E50914"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="88" cy="31" r="2.2" fill="#E50914" />

            {/* Tilted $100 stack group */}
            <g transform="rotate(-5.5 90 155)">
              {/* Deep bottom/left stack thickness shadow */}
              <rect
                x="41"
                y="40"
                width="94"
                height="208"
                rx="2"
                fill="#4D4334"
                stroke="#110D0A"
                strokeWidth="2"
              />
              {/* Mid stacked bill edges */}
              <rect
                x="44"
                y="37"
                width="94"
                height="208"
                rx="2"
                fill="#8B7D67"
                stroke="#14100C"
                strokeWidth="1.5"
              />
              <rect
                x="47"
                y="34"
                width="94"
                height="208"
                rx="2"
                fill="#B3A389"
                stroke="#14100C"
                strokeWidth="1.4"
              />

              {/* Front bill face */}
              <rect
                x="50"
                y="31"
                width="94"
                height="208"
                rx="2"
                fill="url(#billFaceGrad)"
                stroke="#16110D"
                strokeWidth="2"
              />

              {/* Inner engraved bill frame */}
              <rect
                x="57"
                y="38"
                width="80"
                height="194"
                fill="none"
                stroke="#40372B"
                strokeWidth="1.2"
              />

              {/* Top-left and bottom-right 100 markings */}
              <text
                x="63"
                y="54"
                fill="#2E271E"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11.5"
                fontWeight="700"
                letterSpacing="-0.5"
              >
                100
              </text>
              <text
                x="112"
                y="224"
                fill="#2E271E"
                fontFamily="JetBrains Mono, monospace"
                fontSize="11.5"
                fontWeight="700"
                letterSpacing="-0.5"
              >
                100
              </text>

              {/* Center oval seal */}
              <ellipse
                cx="97"
                cy="135"
                rx="24"
                ry="38"
                fill="#A89479"
                fillOpacity="0.65"
                stroke="#3A3126"
                strokeWidth="1.3"
              />

              {/* Bold red currency wrapper band around middle */}
              <path
                d="M40 132 L50 129 L144 129 L144 146 L50 146 L40 149 Z"
                fill="url(#bandRedGrad)"
                stroke="#14090A"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Subtle highlight on the front face of the red band */}
              <rect
                x="50"
                y="130"
                width="94"
                height="15"
                fill="#E50914"
                opacity="0.92"
              />
              <line
                x1="50"
                y1="129.5"
                x2="144"
                y2="129.5"
                stroke="#FF525C"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
            </g>
          </motion.svg>
        </motion.div>

        {/* Bottom centered kicker + bordered button + small red arrow */}
        <motion.div
          className="cash-curtain__prompt"
          animate={isDescending ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <p className="cash-curtain__kicker">THE STORY BEHIND THE HEIST</p>

          <span className="cash-curtain__btn">CLICK TO REVEAL</span>

          <motion.svg
            className="cash-curtain__arrow"
            viewBox="0 0 16 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <line x1="8" y1="1" x2="8" y2="14" />
            <polyline points="3.5 9.5 8 14 12.5 9.5" />
          </motion.svg>
        </motion.div>
      </button>
    </motion.div>
  );
}
