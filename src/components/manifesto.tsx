'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { site } from '@/lib/site'
import { useBlueprint } from './blueprint-provider'

const STRIKE_PATH = 'M 1 5 Q 25 3.4, 50 5 T 99 5'

/**
 * Manifesto — H1 monumental + riscada handwritten.
 *
 * Animação char-by-char com flip 3D no eixo X. Cada letra "cai de costas"
 * girando 180°, scaling de 0, com overshoot back. Inspirado em
 * gsap.com/demos/revert-after-animation. SplitText.revert() limpa o DOM
 * após complete (chars viram texto puro de novo).
 *
 * Trade-off LCP: h1 inicia com opacity 0 inline pra evitar pisca
 * (visível → invisível → animar). Texto fica oculto até GSAP carregar
 * via dynamic import (~300-500ms). Aceito por wow factor.
 *
 * Reduced motion: h1 renderiza visível imediato, sem split.
 */
export function Manifesto() {
  const reduced = useReducedMotion() ?? false
  const { on } = useBlueprint()
  const { previous } = site.manifestoMeta
  const heroRef = useRef<HTMLDivElement>(null)
  const riscadaRef = useRef<HTMLDivElement>(null)
  const riscadaTextRef = useRef<HTMLSpanElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)

  /**
   * Parallax assimétrico — a riscada se desloca y: -40px conforme scroll,
   * 30% mais devagar que o display monumental (scrub 0.5).
   * Spec §22.4 Experimento B.
   */
  useEffect(() => {
    if (reduced) return
    if (typeof window === 'undefined') return
    const riscada = riscadaRef.current
    const hero = heroRef.current?.closest('section') ?? heroRef.current
    if (!riscada || !hero) return

    let cancelled = false
    let killAll: (() => void) | null = null

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !riscada) return
        gsap.registerPlugin(ScrollTrigger)

        const tween = gsap.to(riscada, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        })

        killAll = () => {
          tween.scrollTrigger?.kill()
          tween.kill()
          gsap.set(riscada, { clearProps: 'y' })
        }
      },
    )

    return () => {
      cancelled = true
      killAll?.()
    }
  }, [reduced])

  /**
   * Riscada — word-by-word clip-path sweep (mesma animação das HandNotes).
   * Cor: var(--pencil), idêntica às HandNotes. A linha riscante mantém
   * sua própria animação (pathLength via motion.path) e é coordenada por
   * delay pra começar APÓS o texto terminar de ser escrito.
   *
   * Entra APÓS o manifesto terminar de ser digitado (delay 3.1s), em
   * paralelo com o HandNote "e esse site é meu sistema" em page.tsx.
   *
   * Timeline da riscada (t=delay base, sem overlap entre palavras —
   * stagger.each === duration):
   *  - 3.10s → 4.80s: 5 palavras × 0.34 stagger (texto escreve uma a uma)
   *  - 4.85s → 5.25s: linha riscante anima pathLength 0→1 (0.4s linear)
   */
  useEffect(() => {
    if (reduced) return
    if (typeof window === 'undefined') return
    const el = riscadaTextRef.current
    if (!el) return

    let cancelled = false
    let kill: (() => void) | null = null

    Promise.all([
      document.fonts.ready,
      import('gsap'),
      import('gsap/SplitText'),
    ]).then(([, { gsap }, { SplitText }]) => {
      if (cancelled) return
      gsap.registerPlugin(SplitText)

      const split = new SplitText(el, {
        type: 'words',
        wordsClass: 'rs-word',
      })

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
        // delay 3.1s: entra em paralelo com o HandNote do gutter, após o
        // manifesto terminar de ser digitado e o cursor fazer fade out.
        delay: 3.1,
        // stagger.each === duration: uma palavra por vez, sem overlap.
        stagger: { each: 0.34, from: 'start' },
        onComplete: () => {
          gsap.set(split.words, { clearProps: 'willChange,clipPath' })
        },
      })

      kill = () => {
        tween.kill()
        try {
          split.revert()
        } catch {
          // ignorar
        }
      }
    })

    return () => {
      cancelled = true
      kill?.()
    }
  }, [reduced])

  /**
   * Manifesto com cursor terminal + typewriter:
   * 1. h1 abre invisível (CSS opacity 0)
   * 2. GSAP + SplitText carregam
   * 3. h1 vira visível → cursor aparece sozinho piscando (CSS keyframe)
   * 4. Após ~700ms, manifesto é "digitado" char-by-char
   * 5. Truque pra cursor andar: chars iniciam `display: none` (não ocupam
   *    espaço) e viram `inline-block` em sequência. Cursor sibling
   *    sempre fica logo após o último char visível.
   *
   * Cursor continua piscando após o manifesto inteiro digitado.
   * Sem split.revert() porque cursor precisa do textRef intacto pra
   * ficar grudado no fim.
   */
  useEffect(() => {
    if (reduced) return
    if (typeof window === 'undefined') return
    const h1 = h1Ref.current
    const text = textRef.current
    if (!h1 || !text) return

    let cancelled = false
    let cleanup: (() => void) | null = null

    Promise.all([
      document.fonts.ready,
      import('gsap'),
      import('gsap/SplitText'),
    ]).then(([, { gsap }, { SplitText }]) => {
      if (cancelled || !text) return
      gsap.registerPlugin(SplitText)

      // h1 visível agora (cursor pisca sozinho antes do typewriter)
      gsap.set(h1, { opacity: 1 })

      // type 'words,chars' é crítico: SplitText wrappa cada palavra num
      // inline-block (unidade não-quebrável). Sem isso, chars individuais
      // são inline-block soltos e o browser quebra entre QUAISQUER dois —
      // ex: "produtos." virava "produtos" linha 1 + "." linha 2.
      const split = SplitText.create(text, {
        type: 'words,chars',
        charsClass: 'char',
        wordsClass: 'word',
      })

      // Layout estável: chars ocupam espaço final desde o mount (quebra de
      // linha calculada 1x, sem teleporte mid-word). Cursor vira absolute
      // e é movido por JS pra posição do char atual em cada stagger step.
      // É o melhor dos dois mundos — sem reflow + cursor andando.
      gsap.set(split.chars, { visibility: 'hidden' })

      const cursor = cursorRef.current
      const chars = split.chars as HTMLElement[]

      // h1 vira anchor absoluto pro cursor
      h1.style.position = 'relative'

      // Posição do cursor é relativa ao h1 (anchor absoluto). Como cada
      // palavra agora é inline-block, char.offsetLeft é relativo à palavra,
      // não ao h1. Precisamos de getBoundingClientRect() pra coordenadas
      // absolutas e subtrair o rect do h1 pra obter coords locais.
      const posInH1 = (el: HTMLElement, side: 'left' | 'right') => {
        const h1Rect = h1.getBoundingClientRect()
        const elRect = el.getBoundingClientRect()
        return {
          x: (side === 'right' ? elRect.right : elRect.left) - h1Rect.left,
          y: elRect.top - h1Rect.top,
        }
      }

      if (cursor && chars[0]) {
        // Cursor inicia no começo do primeiro char
        cursor.style.position = 'absolute'
        cursor.style.marginLeft = '0'
        cursor.style.verticalAlign = ''
        cursor.style.transform = ''
        const { x, y } = posInH1(chars[0], 'left')
        cursor.style.left = `${x}px`
        cursor.style.top = `${y}px`
      }

      const tween = gsap.to(chars, {
        delay: 0.7, // cursor sozinho piscando antes da digitação (0.7s)
        visibility: 'visible',
        duration: 0.01,
        ease: 'none',
        stagger: {
          each: 0.045,
          onStart: function (this: gsap.core.Tween) {
            const char = this.targets()[0] as HTMLElement
            if (!cursor || !char) return
            // Cursor pula pra logo depois do char recém-revelado. Coords
            // via getBoundingClientRect (offsetLeft seria relativo à
            // palavra wrapper, dava reset por linha).
            const { x, y } = posInH1(char, 'right')
            cursor.style.left = `${x}px`
            cursor.style.top = `${y}px`
          },
        },
        onComplete: () => {
          // Cursor some no fim — remove .animate-blink (CSS keyframe brigaria
          // com opacity inline) e faz fade out clean.
          if (!cursor) return
          cursor.classList.remove('animate-blink')
          gsap.to(cursor, {
            opacity: 0,
            duration: 0.4,
            delay: 0.3,
            ease: 'power2.out',
          })
        },
      })

      cleanup = () => {
        tween.kill()
        if (cursor) {
          gsap.killTweensOf(cursor)
          cursor.classList.add('animate-blink')
          cursor.style.opacity = ''
          cursor.style.position = ''
          cursor.style.left = ''
          cursor.style.top = ''
          cursor.style.marginLeft = ''
          cursor.style.verticalAlign = ''
          cursor.style.transform = ''
        }
        h1.style.position = ''
        try {
          split.revert()
        } catch {
          // ignorar
        }
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [reduced])

  return (
    <div ref={heroRef}>
      {/* Rascunho riscado — versão genérica da indústria, rejeitada. */}
      <div
        ref={riscadaRef}
        aria-hidden={!on}
        className="mb-4 transition-opacity sm:mb-6"
        style={{
          opacity: on ? 1 : 0,
          transitionDuration: 'var(--duration-base)',
          transitionTimingFunction: 'var(--ease-out-quart)',
        }}
      >
        <span className="relative inline-block max-w-full">
          <span
            ref={riscadaTextRef}
            className="hand text-[var(--pencil)]"
            style={{ fontSize: 'clamp(15px, 1.6vw, 19px)' }}
          >
            {previous}
          </span>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0"
            style={{ top: '52%', transform: 'translateY(-50%)' }}
            width="100%"
            height="10"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
          >
            {reduced ? (
              <path
                d={STRIKE_PATH}
                stroke="var(--pencil)"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
            ) : (
              <motion.path
                d={STRIKE_PATH}
                stroke="var(--pencil)"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
                vectorEffect="non-scaling-stroke"
                // opacity: 0 inicial esconde a "rolha" arredondada que
                // strokeLinecap='round' renderiza em pathLength: 0 (visível
                // como pontinho antes do delay). Vira opacity: 1 instant
                // no início do tween — não interfere no feel do traço.
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                // delay 4.85s: 3.1s (entrada da riscada após manifesto) + 1.75s
                // (5 palavras × 0.34s + buffer pra começar APÓS o texto pronto).
                // ease linear + 0.4s curtinho: feel de caneta riscando com
                // pressão constante, não linha "arrastada pra dentro".
                transition={{
                  pathLength: { duration: 0.4, delay: 4.85, ease: 'linear' },
                  opacity: { duration: 0, delay: 4.85 },
                }}
                viewport={{ once: true, margin: '-40px' }}
              />
            )}
          </svg>
        </span>
      </div>

      {/* H1 inicia com opacity 0 inline (evita flash visível → invisível
          quando GSAP monta). Quando reduced motion, opacity 1 direto. */}
      <h1
        ref={h1Ref}
        aria-label={site.manifesto}
        className="display-monumental"
        style={{ opacity: reduced ? 1 : 0 }}
      >
        <span ref={textRef}>{site.manifesto}</span>
        {/* Cursor terminal — pisca via .animate-blink (globals.css).
            Reduced motion: cursor escondido (sem CSS animation rodando). */}
        {!reduced ? (
          <span
            ref={cursorRef}
            aria-hidden
            className="animate-blink"
            style={{
              display: 'inline-block',
              width: '0.08em',
              height: '0.82em',
              background: 'var(--pencil-darkest)',
              marginLeft: '0.06em',
              verticalAlign: 'baseline',
              transform: 'translateY(-0.05em)',
            }}
          />
        ) : null}
      </h1>
    </div>
  )
}
