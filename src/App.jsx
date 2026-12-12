import { useState } from 'react';
import { Lock } from 'lucide-react';
import {
  STORAGE_KEY,
  PAID_COURSES,
  FREE_AI_TRACKS,
} from './data/resources';
import AccessGate from './components/AccessGate';
import PaidCourseRow from './components/PaidCourseRow';
import FreeAiRow from './components/FreeAiRow';

const FILTER_TABS = [
  { id: 'all', label: 'All Resources' },
  { id: 'paid', label: 'Paid Vault' },
  { id: 'free', label: 'Free AI Tracks' },
];

export default function App() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) === 'true'
  );
  const [activeTab, setActiveTab] = useState('all');

  const handleUnlock = () => {
    sessionStorage.setItem(STORAGE_KEY, 'true');
    setUnlocked(true);
  };

  const handleLock = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setUnlocked(false);
  };

  if (!unlocked) {
    return <AccessGate onUnlock={handleUnlock} />;
  }

  const showPaid = activeTab === 'all' || activeTab === 'paid';
  const showFree = activeTab === 'all' || activeTab === 'free';

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      {/* Subtle radial spotlight glow at top of viewport */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-96"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(212, 255, 0, 0.05), transparent)',
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Studio Navbar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
            DEV &amp; AI STUDIO <span className="text-zinc-600">//</span>{' '}
            <span className="text-[#D4FF00]">1ST YEAR</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Filter Pills */}
            <nav aria-label="Resource filters" className="flex flex-wrap items-center gap-1.5">
              {FILTER_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#D4FF00] text-[#050505]'
                        : 'border border-white/[0.08] bg-[#1B1D24] text-zinc-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#1B1D24] px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <Lock className="h-3 w-3 text-[#D4FF00]" />
              Lock Vault
            </button>
          </div>
        </header>

        {/* Hero Header & Etiquette Strip */}
        <main className="flex-1 space-y-12 py-10">
          <section className="space-y-6">
            <div>
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                First-Year Dev &amp; Design Starter Vault
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-400">
                Shared paid course credentials and free official AI certifications curated to
                kickstart your engineering &amp; design journey.
              </p>
            </div>

            {/* Sleek Horizontal Etiquette Strip */}
            <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#111216] py-3.5 pl-5 pr-4">
              <div className="absolute inset-y-0 left-0 w-1 bg-[#D4FF00]" />
              <p className="text-sm text-zinc-300">
                Keep these logins private. Do not change account passwords, alter profile
                settings, or share outside our group.
              </p>
            </div>
          </section>

          {/* Section 1: Shared Paid Courses */}
          {showPaid && (
            <section aria-labelledby="paid-vault-heading" className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#D4FF00]">
                    01 // Credentials Vault
                  </span>
                  <h2
                    id="paid-vault-heading"
                    className="font-display mt-1 text-2xl font-bold text-white"
                  >
                    Shared Paid Courses
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {PAID_COURSES.map((course) => (
                  <PaidCourseRow key={course.id} course={course} />
                ))}
              </div>
            </section>
          )}

          {/* Section 2: Free Official AI Courses */}
          {showFree && (
            <section aria-labelledby="free-ai-heading" className="space-y-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D4FF00]">
                  02 // Official Certifications
                </span>
                <h2
                  id="free-ai-heading"
                  className="font-display mt-1 text-2xl font-bold text-white"
                >
                  Free Official AI Courses
                </h2>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Start here first — 100% free, zero prior AI experience needed, and official
                  completion credentials for your LinkedIn &amp; resume.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {FREE_AI_TRACKS.map((track) => (
                  <FreeAiRow key={track.id} track={track} />
                ))}
              </div>
            </section>
          )}
        </main>

        {/* Clean Studio Footer */}
        <footer className="border-t border-white/[0.08] pt-6 pb-4 text-center font-mono text-xs text-zinc-500">
          Curated for 1st-Year Juniors &bull; Keep credentials private.
        </footer>
      </div>
    </div>
  );
}
