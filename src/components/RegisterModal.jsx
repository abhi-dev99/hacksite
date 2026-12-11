import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Users } from 'lucide-react';

export default function RegisterModal({ open, onClose }) {
  const [teamName, setTeamName] = useState('');
  const [leaderEmail, setLeaderEmail] = useState('');
  const [teamSize, setTeamSize] = useState('4');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setTeamName('');
    setLeaderEmail('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Register for VIT x CCOEW Money Heist Hackathon"
    >
      <div className="relative w-full max-w-md rounded-[8px] heist-panel-featured p-6 sm:p-8">
        <button
          type="button"
          onClick={handleClose}
          className="btn-heist-secondary absolute top-4 right-4 p-2"
          aria-label="Close registration modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-11 h-11 text-[#dc1420] mx-auto mb-3" />
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dc1420]">
              REGISTRATION RECEIVED
            </p>
            <h3 className="font-heist-display text-3xl text-white mt-1.5">
              WELCOME TO THE PLAN
            </h3>
            <p className="text-sm text-[#b4aea6] mt-2">
              Your team <span className="text-white font-semibold">{teamName}</span>{' '}
              is registered for the VIT × CCOEW Money Heist Hackathon.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn-heist-primary mt-6 px-6 py-2.5"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#dc1420] mb-1">
              <Users className="w-3.5 h-3.5" />
              <span>VIT × CCOEW • 24-HOUR HACKATHON</span>
            </div>
            <h3 className="font-heist-display text-3xl text-white">
              REGISTER YOUR <span className="text-[#dc1420]">TEAM</span>
            </h3>
            <p className="text-xs text-[#a8a29c] mt-1 mb-5 pb-4 border-b border-white/[0.1]">
              2–4 members per team. Free entry for shortlisted teams.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#b4aea6] mb-1.5">
                  Team Name
                </label>
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="e.g. Bella Ciao Labs"
                  className="w-full px-3.5 py-2.5 rounded-[6px] bg-[#050405] border border-white/15 text-sm text-white placeholder:text-[#635e5a] focus:outline-none focus:border-[#c40c16]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#b4aea6] mb-1.5">
                  Team Lead Email
                </label>
                <input
                  type="email"
                  required
                  value={leaderEmail}
                  onChange={(e) => setLeaderEmail(e.target.value)}
                  placeholder="lead@college.edu"
                  className="w-full px-3.5 py-2.5 rounded-[6px] bg-[#050405] border border-white/15 text-sm text-white placeholder:text-[#635e5a] focus:outline-none focus:border-[#c40c16]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#b4aea6] mb-1.5">
                  Team Size
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['2', '3', '4'].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setTeamSize(num)}
                      className={`py-2.5 rounded-[8px] font-sans text-xs font-semibold border transition ${
                        teamSize === num
                          ? 'bg-[#b80a14] border-[#d41520] text-white shadow-[0_4px_14px_rgba(184,10,20,0.35)]'
                          : 'bg-[#080304]/80 border-white/45 text-white hover:border-white hover:bg-[#b80a14]/20'
                      }`}
                    >
                      {num} Members
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="btn-heist-primary group w-full inline-flex items-center justify-center gap-2 py-3"
              >
                <span>Confirm Registration</span>
                <ArrowRight className="w-4 h-4 text-white stroke-[2.1] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
