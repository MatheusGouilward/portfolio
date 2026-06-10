import type { ReactNode } from 'react'
import type { WorkLayer } from '@/lib/work'
import { CaseFigure } from './case-figure'

/**
 * CaseLayer — capítulo do case. Cada layer representa um momento cronológico ou
 * temático da vivência narrada.
 *
 * Renderização:
 * - Header com "Camada · 0X" + título da layer + reading time opcional (badge mono)
 * - Corpo: `paragraphs[]` quando presente, senão fallback pra `body` (legacy)
 * - Figures opcionais após os parágrafos principais (galeria de prova visual)
 * - Pull quote opcional no meio do capítulo (depois dos parágrafos e figures)
 * - Subsections opcionais (H3 + parágrafos + figures próprias) após o corpo principal
 * - `children` no final pra encaixar componente interativo extraído
 */
export function CaseLayer({
  layer,
  index,
  children,
}: {
  layer: WorkLayer
  index: number
  children?: ReactNode
}) {
  const paragraphs =
    layer.paragraphs && layer.paragraphs.length > 0
      ? layer.paragraphs
      : layer.body
        ? [layer.body]
        : []

  return (
    <section className="grid gap-10 border-t border-[var(--line)] py-16 sm:grid-cols-[220px_1fr] sm:gap-16 sm:py-20">
      <div className="flex flex-col gap-3 sm:pt-2">
        <p className="mono-upper text-[var(--pencil-mid)]">
          Camada · 0{index + 1}
        </p>
        {layer.readingTime ? (
          <span
            className="mono-upper inline-flex w-fit items-center border border-[var(--line)] bg-[var(--paper-2)] px-2 py-0.5 text-[var(--pencil-mid)]"
            style={{ fontSize: '10px', borderRadius: '2px' }}
          >
            🕐 {layer.readingTime}
          </span>
        ) : null}
      </div>
      <div>
        <h2 className="display-case-hero text-balance text-[clamp(1.75rem,4vw,3rem)] text-[var(--pencil-darkest)]">
          {layer.title}
        </h2>

        {paragraphs.length > 0 ? (
          <div className="mt-6 max-w-[60ch] space-y-5 text-base leading-relaxed text-[var(--pencil-mid)] sm:text-[18px]">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        ) : null}

        {layer.figures && layer.figures.length > 0 ? (
          <div>
            {layer.figures.map((fig, i) => (
              <div key={i}>
                <CaseFigure {...fig} />
              </div>
            ))}
          </div>
        ) : null}

        {layer.pullQuote ? (
          <blockquote
            className="my-10 max-w-[55ch] border-l-2 border-[var(--pencil)] py-2 pl-6 italic text-[var(--pencil-darkest)]"
            style={{ fontSize: 'clamp(1.125rem, 1.8vw, 1.375rem)', lineHeight: 1.45 }}
          >
            <p>{layer.pullQuote}</p>
          </blockquote>
        ) : null}

        {layer.subsections && layer.subsections.length > 0 ? (
          <div className="mt-10 space-y-10">
            {layer.subsections.map((sub) => (
              <div key={sub.title}>
                <h3 className="text-[clamp(1.125rem,1.8vw,1.375rem)] font-bold leading-snug text-[var(--pencil-darkest)]">
                  {sub.title}
                </h3>
                <div className="mt-4 max-w-[60ch] space-y-5 text-base leading-relaxed text-[var(--pencil-mid)] sm:text-[17px]">
                  {sub.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {sub.figures && sub.figures.length > 0 ? (
                  <div>
                    {sub.figures.map((fig, i) => (
                      <div key={i}>
                        <CaseFigure {...fig} />
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        {children ? <div className="mt-12">{children}</div> : null}
      </div>
    </section>
  )
}
