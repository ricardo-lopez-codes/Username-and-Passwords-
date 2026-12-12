import { ArrowUpRight } from 'lucide-react';

export default function FreeAiRow({ track }) {
  const isClaude = track.provider.toLowerCase().includes('anthropic');

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111216] p-6 transition-colors hover:border-white/[0.16]">
      <div>
        {/* Studio Metadata Tags */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-[#181A20] px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-300">
            {isClaude ? 'ANTHROPIC' : 'OPENAI'}
          </span>
          <span className="inline-flex items-center rounded-md border border-[#D4FF00]/25 bg-[#D4FF00]/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#D4FF00]">
            {isClaude ? 'FREE + COMPLETION BADGE' : 'FREE FOUNDATIONS'}
          </span>
        </div>

        <h3 className="font-display mt-4 text-xl font-bold text-white">
          {isClaude ? 'Claude Academy' : 'OpenAI Academy'}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          {isClaude ? (
            <>
              Official hands-on courses covering <em>Claude 101</em>, <em>Claude Code 101</em>,{' '}
              <em>Introduction to Claude Cowork</em>, and <em>Model Context Protocol (MCP)</em>.
            </>
          ) : (
            <>
              OpenAI&apos;s official <em>AI Foundations</em> course built for newcomers to master
              generative AI fundamentals, prompting, and practical workflows.
            </>
          )}
        </p>

        {/* Highlight Pill */}
        <div className="mt-4 inline-flex items-center rounded-full border border-white/[0.08] bg-[#181A20] px-3 py-1 font-mono text-xs text-zinc-200">
          {isClaude
            ? 'Recommended Start: Claude 101'
            : 'Recommended Start: AI Foundations'}
        </div>
      </div>

      {/* High-Contrast CTA */}
      <div className="mt-6">
        <a
          href={track.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#D4FF00] px-4 py-3 text-sm font-bold text-[#050505] transition-colors hover:bg-[#dcff33] active:bg-[#c5ee00]"
        >
          {isClaude ? 'Start Claude Courses' : 'Start OpenAI Course'}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
