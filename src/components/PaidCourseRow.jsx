import { useState } from 'react';
import { Copy, Check, Eye, EyeOff, ArrowUpRight } from 'lucide-react';

export default function PaidCourseRow({ course }) {
  const [showPassword, setShowPassword] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const hasCredentials = Boolean(course.email && course.password);
  const maskedPassword = '•'.repeat(course.password.length || 10);

  const topTag = hasCredentials
    ? `${course.platform.toUpperCase()} • SHARED LOGIN`
    : `${course.platform.toUpperCase()} • OTP AUTH`;

  const displayTitle = hasCredentials
    ? course.title
    : 'Graphic Design Masterclass';

  const ctaLabel = hasCredentials
    ? `Launch ${course.platform}`
    : `Open ${course.platform}`;

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111216] p-6 transition-colors hover:border-white/[0.16]">
      <div>
        {/* Studio Metadata Tag */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-[#181A20] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-300">
            {topTag}
          </span>
          <span
            className={`h-2 w-2 rounded-full ${
              hasCredentials ? 'bg-[#D4FF00]' : 'bg-zinc-500'
            }`}
            title={hasCredentials ? 'Direct Credentials' : 'OTP Required'}
          />
        </div>

        <h3 className="font-display mt-4 text-xl font-bold text-white">
          {displayTitle}
        </h3>

        {/* Recessed Studio Parameter Boxes */}
        {hasCredentials ? (
          <div className="mt-5 space-y-3">
            {/* Email Parameter Box */}
            <div className="rounded-xl border border-white/[0.06] bg-[#181A20] p-3.5">
              <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Email
              </div>
              <div className="flex items-center justify-between gap-2">
                <code className="truncate font-mono text-sm text-zinc-100">
                  {course.email}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(course.email, 'email')}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors ${
                    copiedKey === 'email'
                      ? 'border-[#D4FF00] bg-[#D4FF00] text-[#050505]'
                      : 'border-white/[0.08] bg-[#1B1D24] text-zinc-200 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {copiedKey === 'email' ? (
                    <>
                      Copied
                      <Check className="h-3 w-3" />
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Password Parameter Box */}
            <div className="rounded-xl border border-white/[0.06] bg-[#181A20] p-3.5">
              <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Password
              </div>
              <div className="flex items-center justify-between gap-2">
                <code className="truncate font-mono text-sm tracking-wider text-zinc-100">
                  {showPassword ? course.password : maskedPassword}
                </code>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#1B1D24] px-2.5 py-1 font-mono text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                  >
                    {showPassword ? (
                      <>
                        <EyeOff className="h-3 w-3" />
                        Hide
                      </>
                    ) : (
                      <>
                        <Eye className="h-3 w-3" />
                        Show
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(course.password, 'password')}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors ${
                      copiedKey === 'password'
                        ? 'border-[#D4FF00] bg-[#D4FF00] text-[#050505]'
                        : 'border-white/[0.08] bg-[#1B1D24] text-zinc-200 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {copiedKey === 'password' ? (
                      <>
                        Copied
                        <Check className="h-3 w-3" />
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#181A20] p-4">
            <div className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#D4FF00]">
              Login Instructions
            </div>
            <p className="text-sm leading-relaxed text-zinc-300">
              Select &apos;Log in with Phone Number&apos; on Udemy and DM me on WhatsApp for the
              live OTP code.
            </p>
          </div>
        )}
      </div>

      {/* Primary Acid Lime Action */}
      <div className="mt-6">
        <a
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#D4FF00] px-4 py-3 text-sm font-bold text-[#050505] transition-colors hover:bg-[#dcff33] active:bg-[#c5ee00]"
        >
          {ctaLabel}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
