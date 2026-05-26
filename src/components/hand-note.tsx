'use client'

import { useReducedMotion } from 'motion/react'
import {
  Fragment,
  useContext,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/utils'
import { useBlueprint } from './blueprint-provider'
import { ConstructionContext } from './construction-section'

type HandNoteProps = {
  /** Texto handwritten. Voz humana, sem nomear lei. Use `\n` pra quebra explícita. */
  note: string
  /** Inclinação em graus. Default -3. */
  rotation?: number
  /** Delay extra (segundos) aplicado ao stagger de chars no Branch 3 (GSAP). Ignorado dentro de ConstructionSection. */
  delay?: number
  /** Origem do transform — onde a rotação "ancora". */
  origin?: 'left top' | 'right top' | 'left bottom' | 'right bottom' | 'center'
  /** Tamanho da fonte. */
  fontSize?: string
  /** Largura máxima do bloco. Ignorado se noWrap=true ou se o note tem `\n`. */
  maxWidth?: number
  /** Alinhamento do texto dentro do bloco. */
  align?: 'left' | 'right' | 'center'
  /** Força 1 linha (white-space: nowrap + width: max-content). */
  noWrap?: boolean
  /**
   * @deprecated A partir do TASKS.md #39, a responsabilidade de animar HandNotes
   * no scroll vive no hook `useScrollConstruction` (CLAUDE.md §23). Marca o span
   * com `data-construct="handnote"` na section pai e o hook captura. A prop
   * `scrub` agora é ignorada — mantida por compat enquanto callers são migrados.
   */
  scrub?: boolean
  className?: string
}

/**
 * Anotação handwritten (DOM text, font Architects Daughter), sem seta.
 * Vive onde faz sentido em relação ao conteúdo que comenta.
 *
 * Quebra de linha: `\n` no note força quebra exata. Sem `\n` + sem noWrap,
 * usa maxWidth como limite e CSS auto-break.
 *
 * Animação: char-by-char ink-settle (CLAUDE.md §23 layer 6) via GSAP SplitText.
 *  - Branch 2 (in ConstructionSection): hook do parent assume controle via
 *    `data-construct="handnote"` em timeline mestre com scrub.
 *  - Branch 3 (fora): effect local com `ScrollTrigger once: true`.
 */
export function HandNote({
  note,
  rotation = -3,
  delay = 0,
  origin = 'right top',
  fontSize = 'clamp(16px, 1.4vw, 19px)',
  maxWidth = 220,
  align = 'right',
  noWrap = false,
  className,
}: HandNoteProps) {
  const { on } = useBlueprint()
  const reduced = useReducedMotion() ?? false
  const inConstruction = useContext(ConstructionContext)
  const spanRef = useRef<HTMLSpanElement>(null)

  // Branch 3 GSAP ink-settle — char-by-char (CLAUDE.md §23 layer 6).
  // Só dispara fora de ConstructionSection e fora de reduced-motion.
  // ScrollTrigger once: true replica viewport once do Motion antigo.
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (reduced || inConstruction) return
    const el = spanRef.current
    if (!el) return

    let cancelled = false
    let kill: (() => void) | null = null

    Promise.all([
      // Aguarda fontes carregarem antes de medir/splitar. Sem isso, o
      // SplitText pode quebrar em larguras de fallback e reflow quando
      // Architects Daughter chega. Também sincroniza com o manifesto
      // (que também aguarda fonts.ready), tornando o `delay` determinístico
      // em relação à timeline do manifesto.
      document.fonts.ready,
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
    ]).then(([, { gsap }, { ScrollTrigger }, { SplitText }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger, SplitText)

      // Word-by-word: cada palavra entra com clip-path sweep (esquerda→direita,
      // simula caneta passando) + micro-overshoot em y/rotation (pulso da mão).
      // Lê como "frase sendo escrita", não "particula caindo".
      const split = new SplitText(el, {
        type: 'words',
        wordsClass: 'hn-word',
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
        // stagger.each === duration: cada palavra termina ANTES da próxima
        // começar (sem overlap). Lê como "uma palavra por vez", não particula
        // contínua. Ritmo de quem escreve com pausa entre palavras.
        stagger: { each: 0.34, from: 'start' },
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onComplete: () => {
          gsap.set(split.words, { clearProps: 'willChange,clipPath' })
        },
      })

      kill = () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        split.revert()
      }
    })

    return () => {
      cancelled = true
      kill?.()
    }
  }, [reduced, inConstruction, delay, note])

  const hasExplicitBreaks = note.includes('\n')
  const lines = hasExplicitBreaks ? note.split('\n') : null

  const baseStyle: CSSProperties = noWrap
    ? {
        fontSize,
        lineHeight: 1.3,
        textAlign: align,
        transformOrigin: origin,
        whiteSpace: 'nowrap',
        width: 'max-content',
      }
    : hasExplicitBreaks
      ? {
          fontSize,
          lineHeight: 1.3,
          textAlign: align,
          transformOrigin: origin,
          width: 'max-content',
        }
      : {
          fontSize,
          lineHeight: 1.3,
          maxWidth,
          textAlign: align,
          transformOrigin: origin,
        }

  const isInlineBlock = noWrap || hasExplicitBreaks
  const inlineBlockClass = isInlineBlock ? 'inline-block' : 'block'

  const content: ReactNode = lines
    ? lines.map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < lines.length - 1 ? <br /> : null}
        </Fragment>
      ))
    : note

  const baseClassName = cn(
    'hand text-[var(--pencil)]',
    inlineBlockClass,
    'transition-opacity duration-[var(--duration-base)] ease-[var(--ease-out-quart)]',
    on ? 'opacity-100' : 'opacity-0',
    className,
  )

  return (
    <span
      ref={spanRef}
      data-construct="handnote"
      aria-hidden={!on}
      className={baseClassName}
      style={{ ...baseStyle, transform: `rotate(${rotation}deg)` }}
    >
      {content}
    </span>
  )
}
