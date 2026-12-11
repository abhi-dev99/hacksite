import React, { useState } from 'react';
import { X, PhoneCall, Send, CheckCircle2 } from 'lucide-react';

export default function RedPhoneModal({ open, onClose }) {
  const [squadName, setSquadName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Squad & Eligibility');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const handleClose = () => {
    setSent(false);
    setSquadName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="HQ Red Phone Transmission"
    >
      <div className="relative w-full max-w-lg rounded-[6px] heist-panel-featured p-6 sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-[4px] border border-white/12 bg-[#070709] text-[#8e8e98] hover:text-white hover:border-[#e50914] transition"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {sent ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-[4px] bg-[#e50914]/15 border border-[#e50914]/50 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6 text-[#e50914]" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#e50914]">
              TRANSMISSION LOGGED
            </p>
            <h3 className="font-heist-display text-3xl text-white mt-2">
              HQ HAS RECEIVED YOUR SIGNAL
            </h3>
            <p className="text-sm text-[#a1a1aa] mt-2 max-w-sm mx-auto">
              An organizing operative will reply to{' '}
              <span className="text-white font-medium">
                {email || 'your inbox'}
              </span>{' '}
              shortly. Keep your channels open.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn-heist-primary mt-6 px-6 py-2.5 rounded-[4px] text-sm font-semibold"
            >
              Return to Hideout
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/[0.08]">
              <div className="w-10 h-10 rounded-[4px] bg-[#e50914]/15 border border-[#e50914]/45 flex items-center justify-center">
                <PhoneCall className="w-5 h-5 text-[#e50914]" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e50914]">
                  DIRECT LINE • PROFESSOR HQ
                </p>
                <h3 className="font-heist-display text-2xl sm:text-3xl text-white">
                  RING THE HQ RED PHONE
                </h3>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8e8e98] mb-1.5">
                    Operative / Squad Name
                  </label>
                  <input
                    type="text"
                    required
                    value={squadName}
                    onChange={(e) => setSquadName(e.target.value)}
                    placeholder="e.g. Cipher Squad"
                    className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#060608] border border-white/12 text-sm text-white placeholder:text-[#52525b] focus:outline-none focus:border-[#e50914]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8e8e98] mb-1.5">
                    Reply Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu"
                    className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#060608] border border-white/12 text-sm text-white placeholder:text-[#52525b] focus:outline-none focus:border-[#e50914]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8e8e98] mb-1.5">
                  Intel Sector
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#060608] border border-white/12 text-sm text-white focus:outline-none focus:border-[#e50914]"
                >
                  <option>Squad & Eligibility</option>
                  <option>Hardware & Tech Stack</option>
                  <option>24h Venue & Provisions</option>
                  <option>Prizes & Judging</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#8e8e98] mb-1.5">
                  Your Question
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe what you need clarified before the vault opens..."
                  className="w-full px-3.5 py-2.5 rounded-[4px] bg-[#060608] border border-white/12 text-sm text-white placeholder:text-[#52525b] focus:outline-none focus:border-[#e50914] resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-heist-primary w-full inline-flex items-center justify-center gap-2 font-semibold text-sm py-3 rounded-[4px]"
              >
                <Send className="w-4 h-4" />
                <span>Transmit Question to HQ</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
