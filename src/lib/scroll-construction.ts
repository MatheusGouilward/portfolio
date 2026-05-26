'use client'

import { useEffect, type RefObject } from 'react'

/**
 * useScrollConstruction — hook que orquestra as 6 camadas da construção em
 * camadas (CLAUDE.md §23) numa única ScrollTrigger timeline por seção.
 *
 * Cada seção marca elementos com `data-construct="heading|body|handnote"`
 * (zero acoplamento — o hook lê do DOM). Pass 1+2 cobre camadas 3, 4, 6.
 * Pass 3 (grid/frame/arrows) é pós-launch.
 *
 * - prefers-reduced-motion → hook NÃO inicializa, conteúdo fica em estado
 *   final imediato (DOM puro, sem split).
 * - GSAP + SplitText via dynamic import → bundle inicial preservado.
 * - `split.revert()` no cleanup → DOM original restaurado sem `clearProps`
 *   (que clobbaria transforms externos como rotate da HandNote).
 *
 * Refs: TASKS.md #39, CLAUDE.md §23.
 */
type ConstructionOptions = {
  enabled?: boolean
  layers?: Partial<{
    heading: boolean
    body: boolean
    handnote: boolean
    grid: boolean
    frame: boolean
    arrows: boolean
  }>
  start?: string
  end?: string
  scrub?: number
}

export function useScrollConstruction(
  sectionRef: RefObject<HTMLElement | null>,
  opts: ConstructionOptions = {},
) {
  // Stringify opts pra evitar rerun do effect a cada render do consumer
  // (opts é objeto inline; identidade muda mesmo com mesmo conteúdo).
  const optsKey = JSON.stringify(opts)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (opts.enabled === false) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const section = sectionRef.current
    if (!section) return

    let cancelled = false
    let kill: (() => void) | null = null

    Promise.all([
      document.fonts.ready,
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
    ]).then(([, { gsap }, { ScrollTrigger }, { SplitText }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger, SplitText)

      const layers = {
        heading: true,
        body: true,
        handnote: true,
        grid: false,
        frame: false,
        arrows: false,
        ...opts.layers,
      }

      const splits: Array<{ revert: () => void }> = []

      // Detecta se a section já passou da viewport ao mount. Se sim,
      // pulamos a animação (renderiza estado final) — caso contrário a
      // timeline scrub pode pisar no estado final sem animar, deixando
      // o conteúdo invisível (gsap.set inicial sem chance de reverter).
      const rect = section.getBoundingClientRect()
      const viewportH = window.innerHeight
      // "passed" = section topo já está acima da viewport quando ela
      // ENTRA em campo de uma trigger 'top 85%'. Se section.top já está
      // abaixo de 35% da viewport (end position), trigger já passou.
      const alreadyPassed = rect.top < viewportH * 0.35

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: opts.start ?? 'top 85%',
          end: opts.end ?? 'top 20%',
          scrub: opts.scrub ?? 0.5,
        },
      })

      // CAMADA 3 — headings word-by-word ink-settle
      if (layers.heading) {
        const headings = section.querySelectorAll<HTMLElement>(
          '[data-construct="heading"]',
        )
        headings.forEach((h) => {
          const split = new SplitText(h, { type: 'words', wordsClass: 'sc-word' })
          splits.push(split)
          // Se section já passou (above the fold), pula estado inicial
          // invisível — gsap.set seria aplicado mas timeline scrub não
          // animaria (já está em progress 1).
          if (!alreadyPassed) {
            gsap.set(split.words, {
              opacity: 0,
              y: 12,
              filter: 'blur(4px)',
              scale: 0.94,
              rotation: () => gsap.utils.random(-1.5, 1.5),
              transformOrigin: 'center bottom',
              display: 'inline-block',
              willChange: 'transform, opacity, filter',
            })
            tl.to(
              split.words,
              {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                scale: 1,
                rotation: 0,
                ease: 'power3.out',
                duration: 0.5,
                stagger: { each: 0.06, from: 'start' },
              },
              0.1,
            )
          }
        })
      }

      // CAMADA 4 — body content line-by-line via clip-path
      if (layers.body) {
        const bodies = section.querySelectorAll<HTMLElement>(
          '[data-construct="body"]',
        )
        bodies.forEach((b) => {
          const split = new SplitText(b, { type: 'lines', linesClass: 'sc-line' })
          splits.push(split)
          if (!alreadyPassed) {
            gsap.set(split.lines, {
              clipPath: 'inset(0 0 100% 0)',
              willChange: 'clip-path',
            })
            tl.to(
              split.lines,
              {
                clipPath: 'inset(0 0 0% 0)',
                ease: 'power2.out',
                duration: 0.5,
                stagger: 0.08,
              },
              0.3,
            )
          }
        })
      }

      // CAMADA 6 — HandNotes word-by-word com clip-path sweep (caneta no papel).
      // IMPORTANTE: cada HandNote tem ScrollTrigger PRÓPRIO com `once: true`
      // (NÃO entra na timeline scrub mestre). Razão: scrub é bidirectional —
      // scroll up faria as palavras desaparecerem de volta. Uma vez escrito,
      // o rabisco fica.
      const noteTweens: gsap.core.Tween[] = []
      if (layers.handnote) {
        const notes = section.querySelectorAll<HTMLElement>(
          '[data-construct="handnote"]',
        )
        notes.forEach((n) => {
          const split = new SplitText(n, {
            type: 'words',
            wordsClass: 'sc-word',
          })
          splits.push(split)
          if (!alreadyPassed) {
            gsap.set(split.words, {
              opacity: 0,
              y: 6,
              rotation: () => gsap.utils.random(-0.8, 0.8),
              clipPath: 'inset(0 100% 0 0)',
              display: 'inline-block',
              transformOrigin: '50% 80%',
              willChange: 'transform, opacity, clip-path',
            })
            const tween = gsap.to(split.words, {
              opacity: 1,
              y: 0,
              rotation: 0,
              clipPath: 'inset(0 0% 0 0)',
              ease: 'power2.out',
              duration: 0.34,
              // stagger.each === duration: uma palavra por vez, sem overlap.
              stagger: { each: 0.34, from: 'start' },
              scrollTrigger: {
                trigger: n,
                start: 'top 90%',
                once: true,
              },
              onComplete: () => {
                gsap.set(split.words, { clearProps: 'willChange,clipPath' })
              },
            })
            noteTweens.push(tween)
          }
        })
      }

      // CAMADAS 1, 2, 5 (grid, frame, arrows) — Pass 3 pós-launch.

      // Sinaliza ao ScrollProvider que o DOM mudou (SplitText spans inseridos).
      // O provider agrupa pedidos vindos das N ConstructionSection em 1 refresh
      // debounced via rIC — evita N² recálculo em mobile mid-range.
      window.dispatchEvent(new Event('mg:needs-st-refresh'))

      kill = () => {
        tl.scrollTrigger?.kill()
        tl.kill()
        noteTweens.forEach((t) => {
          t.scrollTrigger?.kill()
          t.kill()
        })
        splits.forEach((s) => s.revert())
      }
    })

    return () => {
      cancelled = true
      kill?.()
    }
    // optsKey serializa opts; sectionRef.current é estável após mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionRef, optsKey])
}
