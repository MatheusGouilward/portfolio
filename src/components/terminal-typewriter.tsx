'use client'

import { useLayoutEffect, useRef } from 'react'

/**
 * TerminalTypewriter — orquestra a animação de duas fases pra seção craft:
 *
 *  FASE 1 (typewriter): percorre cada `[data-tw-line]` em DOM order, fazendo
 *    sweep de clipPath (esquerda → direita, ease linear). Sensação de chars
 *    aparecendo um a um. Antes da animação começar, todos os `[data-scramble]`
 *    têm seu textContent trocado por chars random — então durante o typewriter
 *    o usuário vê "texto criptografado" sendo digitado pelo terminal.
 *
 *  FASE 2 (decrypt): após a fase 1 terminar, gatilha GSAP ScrambleTextPlugin
 *    em cascade por cada `[data-scramble]` — chars random ciclam até estabilizar
 *    no texto original. Tipo decriptação revelando o conteúdo real.
 *
 * Inserido como sibling invisível dentro da <ConstructionSection> craft. Sobe
 * via DOM até a <section> ancestral pra observar/animar. Single source of
 * coordination — CraftRow é puro render (sem efeito próprio).
 *
 * prefers-reduced-motion: bypass total. Linhas continuam visíveis sem clipPath;
 * scramble targets mantêm textContent original.
 */
export function TerminalTypewriter() {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const self = ref.current
    if (!self) return
    const section = self.closest('section')
    if (!section) return

    // Filtra elementos display:none (ex: linhas mobile em desktop e vice-versa)
    // — animar invisíveis adiciona tempo morto sem ganho visual.
    const isVisible = (el: HTMLElement) => {
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.height > 0
    }

    const lines = Array.from(
      section.querySelectorAll<HTMLElement>('[data-tw-line]'),
    ).filter(isVisible)
    const scrambles = Array.from(
      section.querySelectorAll<HTMLElement>('[data-scramble]'),
    ).filter(isVisible)
    if (lines.length === 0) return

    // Captura textos originais ANTES de overwriting.
    const originals = new Map<HTMLElement, string>()
    scrambles.forEach((el) => {
      originals.set(el, el.textContent ?? '')
    })

    // Pre-state síncrono (useLayoutEffect → antes do paint):
    //   - lines: clipPath escondendo (inset right 100%)
    //   - scrambles: textContent virou chars random
    // Evita flash do conteúdo real antes do trigger.
    lines.forEach((line) => {
      line.style.clipPath = 'inset(0 100% 0 0)'
    })
    scrambles.forEach((el) => {
      const orig = originals.get(el) ?? ''
      const chars = charsetFor(el.dataset.scramble ?? '')
      el.textContent = randomString(orig.length, chars)
    })

    let cancelled = false
    let fired = false
    let observer: IntersectionObserver | null = null

    const loadPromise = Promise.all([
      document.fonts.ready,
      import('gsap'),
      import('gsap/ScrambleTextPlugin'),
    ])

    const fire = async () => {
      if (fired || cancelled) return
      fired = true
      const [, { gsap }, { ScrambleTextPlugin }] = await loadPromise
      if (cancelled) return
      gsap.registerPlugin(ScrambleTextPlugin)

      const tl = gsap.timeline({
        onComplete: () => {
          // Limpa clipPath pra não interferir em hover/layout posteriores.
          gsap.set(lines, { clearProps: 'clipPath' })
        },
      })

      // FASE 1 — typewriter sweep linha-a-linha em sequência.
      // Duração proporcional ao tamanho do texto visível (chars/sec const).
      lines.forEach((line) => {
        const len = Math.max((line.textContent ?? '').length, 8)
        const duration = clamp(len * 0.012, 0.2, 1.2)
        tl.to(line, {
          duration,
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
        })
      })

      // Pausa curta separando "comando foi digitado" de "agora decripta".
      tl.to({}, { duration: 0.3 })

      // FASE 2 — decrypt cada scramble target em cascade.
      scrambles.forEach((el, i) => {
        const orig = originals.get(el) ?? ''
        const chars = charsetFor(el.dataset.scramble ?? '')
        tl.to(
          el,
          {
            duration: 0.7,
            scrambleText: {
              text: orig,
              chars,
              speed: 0.3,
              tweenLength: false,
            },
          },
          i === 0 ? '>0' : '<0.06',
        )
      })
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) fire()
        }
      },
      { rootMargin: '0px 0px -25% 0px', threshold: 0 },
    )
    observer.observe(section)

    return () => {
      cancelled = true
      observer?.disconnect()
    }
  }, [])

  // Marker invisível — só serve pra ref do componente conseguir achar a section pai.
  return <div ref={ref} aria-hidden style={{ display: 'none' }} />
}

function charsetFor(kind: string): string {
  switch (kind) {
    case 'hash':
      return '0123456789abcdef'
    case 'date':
      return '0123456789'
    case 'wip':
    case 'tags':
      return 'abcdefghijklmnopqrstuvwxyz[]'
    case 'title':
    default:
      return 'upperAndLowerCase'
  }
}

function randomString(length: number, charsKey: string): string {
  const pool =
    charsKey === 'upperAndLowerCase'
      ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
      : charsKey
  let out = ''
  for (let i = 0; i < length; i++) {
    out += pool[Math.floor(Math.random() * pool.length)]
  }
  return out
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n))
}
