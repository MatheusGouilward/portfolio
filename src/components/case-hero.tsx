import type { Work } from '@/lib/work'

/**
 * CaseHero — header do case. Tagline monumental + metadata factual + reading time
 * opcional (badge mono).
 *
 * Labels em PT-BR (decisão de coerência com o resto do site).
 */
export function CaseHero({ work }: { work: Work }) {
  return (
    <header className="relative isolate overflow-hidden pt-24 pb-28 sm:pt-32 sm:pb-40">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_80%)]"
        style={{
          background: `radial-gradient(55% 50% at 25% 15%, hsl(${work.hue} / 0.22), transparent 65%), radial-gradient(45% 50% at 85% 90%, hsl(${work.hue} / 0.14), transparent 60%)`,
        }}
      />

      <div className="flex flex-wrap items-center gap-3">
        <p className="mono-upper text-[var(--pencil-mid)]">Case · {work.company}</p>
        {work.readingTime ? (
          <span
            className="mono-upper inline-flex items-center border border-[var(--line)] bg-[var(--paper-2)] px-2 py-0.5 text-[var(--pencil-mid)]"
            style={{ fontSize: '10px', borderRadius: '2px' }}
          >
            🕐 leitura {work.readingTime}
          </span>
        ) : null}
      </div>

      <h1 className="display-case-hero mt-8 text-balance text-[clamp(2.75rem,7vw,5.5rem)] text-[var(--pencil-darkest)]">
        {work.tagline}
      </h1>

      <dl className="mt-14 flex flex-wrap gap-x-14 gap-y-4 text-sm text-[var(--pencil-mid)]">
        <div className="flex flex-col gap-1">
          <dt className="mono-upper">Cargo</dt>
          <dd className="text-[var(--pencil-darkest)]">{work.role}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="mono-upper">Período</dt>
          <dd className="text-[var(--pencil-darkest)]">{work.period}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="mono-upper">Setor</dt>
          <dd className="text-[var(--pencil-darkest)]">{work.domain}</dd>
        </div>
      </dl>
    </header>
  )
}
