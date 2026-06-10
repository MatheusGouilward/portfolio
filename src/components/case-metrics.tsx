import type { WorkMetric } from '@/lib/work'

/**
 * CaseMetrics — peak metric do case. Cada métrica renderiza valor monumental + label.
 * `footnote` opcional aparece em mono pequeno abaixo do label, explicando origem do dado.
 */
export function CaseMetrics({ metrics }: { metrics: WorkMetric[] }) {
  return (
    <section className="grid gap-10 border-t border-[var(--line)] py-20 sm:grid-cols-[220px_1fr] sm:gap-16 sm:py-28">
      <p className="mono-upper text-[var(--pencil-mid)] sm:pt-2">O que mudou</p>
      <ul className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
        {metrics.map((m) => (
          <li key={m.label} className="border-l-2 border-[var(--pencil)] pl-6">
            <p
              className="display-case-hero tabular-nums text-[var(--pencil-darkest)]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.02 }}
            >
              {m.value}
            </p>
            <p className="mt-3 mono-upper text-[var(--pencil-mid)]">{m.label}</p>
            {m.footnote ? (
              <p
                className="mt-2 max-w-[36ch] text-[var(--pencil-mid)]"
                style={{ fontSize: '12px', lineHeight: 1.45 }}
              >
                {m.footnote}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}
