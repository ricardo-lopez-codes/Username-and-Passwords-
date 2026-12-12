import { useState } from 'react';
import { Lock, Eye, EyeOff, ArrowUpRight } from 'lucide-react';
import { ACCESS_CODE } from '../data/resources';

export default function AccessGate({ onUnlock }) {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.trim() === ACCESS_CODE) {
      setError('');
      onUnlock();
    } else {
      setError('Invalid studio passcode. Check with your group.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/90 px-4 backdrop-blur-md">
      {/* Subtle studio top spotlight */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-80"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(212, 255, 0, 0.05), transparent)',
        }}
      />

      <div className="relative w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#111216] p-7">
        <div className="mb-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-[#181A20] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#D4FF00]">
            <Lock className="h-3 w-3" />
            Privacy Shield
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            DEV &amp; AI STUDIO
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Enter the shared batch passcode to unlock course credentials and starter tracks.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="studio-passcode"
              className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-zinc-400"
            >
              Access Passcode
            </label>
            <div className="relative flex items-center">
              <input
                id="studio-passcode"
                type={showCode ? 'text' : 'password'}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter passcode..."
                autoFocus
                autoComplete="off"
                className="w-full rounded-xl border border-white/[0.08] bg-[#181A20] py-3 pl-3.5 pr-11 font-mono text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#D4FF00]/60"
              />
              <button
                type="button"
                onClick={() => setShowCode((prev) => !prev)}
                aria-label={showCode ? 'Hide passcode' : 'Show passcode'}
                className="absolute right-2 rounded-lg bg-[#1B1D24] p-1.5 text-zinc-400 transition-colors hover:text-white"
              >
                {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {error && (
              <p className="mt-2 font-mono text-xs text-rose-400" role="alert">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4FF00] px-4 py-3 text-sm font-bold text-[#050505] transition-colors hover:bg-[#dcff33] active:bg-[#c5ee00]"
          >
            Unlock Vault
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Session persists until tab closes or locked
        </p>
      </div>
    </div>
  );
}
