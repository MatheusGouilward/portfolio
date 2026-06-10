import Link from 'next/link'
import type { Work } from '@/lib/work'

/**
 * CaseClosing — fechamento que abre, não fecha (Zeigarnik). Pull quote opcional
 * aparece entre o body e o link "next", como momento contemplativo.
 */
export function CaseClosing({ work }: { work: Work }) {
  return (
    <section className="grid gap-10 border-t border-[var(--line)] py-20 sm:grid-cols-[220px_1fr] sm:gap-16 sm:py-28">
      <p className="mono-upper text-[var(--pencil-mid)] sm:pt-2">Fechamento</p>
      <div>
        <p
          className="max-w-[60ch] text-[var(--pencil-darkest)]"
          style={{
            fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
            fontWeight: 500,
            lineHeight: 1.5,
          }}
        >
          {work.closing.body}
        </p>

        {work.closingPullQuote ? (
          <blockquote
            className="mt-10 max-w-[55ch] border-l-2 border-[var(--pencil)] py-2 pl-6 italic text-[var(--pencil-darkest)]"
            style={{ fontSize: 'clamp(1.125rem, 1.8vw, 1.375rem)', lineHeight: 1.45 }}
          >
            <p>{work.closingPullQuote}</p>
          </blockquote>
        ) : null}

        <Link
          href={work.closing.nextHref}
          className="mono-upper mt-10 inline-flex items-center gap-2 text-[var(--pencil-mid)] transition-all duration-300 hover:translate-x-1 hover:text-[var(--pencil-darkest)]"
        >
          {work.closing.nextLabel}
        </Link>
      </div>
    </section>
  )
}
