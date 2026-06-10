import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { CaseFigure as CaseFigureProps } from '@/lib/work'

/**
 * CaseFigure — figura visual dentro de um capítulo de case.
 *
 * Renderiza imagem otimizada via next/image com caption opcional em mono pequeno.
 * Suporta variações de background pra screenshots com fundo dark (não compete com o paper).
 *
 * Sizes:
 * - sm: max-w-md (~448px)
 * - md: max-w-2xl (~672px)
 * - lg: max-w-3xl (~768px)
 * - full: 100% do container (default)
 *
 * Background:
 * - paper: --paper (default — sem moldura)
 * - paper-2: --paper-2 (moldura leve)
 * - dark: pencil-darkest (pra screenshots dark mode, como Genie Bot ou AdaptAI)
 */
export function CaseFigure({
  src,
  alt,
  caption,
  width,
  height,
  size = 'full',
  background = 'paper',
}: CaseFigureProps) {
  const containerClass = cn(
    'my-10',
    size === 'sm' && 'max-w-md',
    size === 'md' && 'max-w-2xl',
    size === 'lg' && 'max-w-3xl',
  )

  const frameClass = cn(
    'relative overflow-hidden',
    background === 'paper-2' && 'border border-[var(--line)] bg-[var(--paper-2)] p-3',
    background === 'dark' && 'border border-[var(--line-strong)] bg-[var(--pencil-darkest)] p-3',
  )

  return (
    <figure className={containerClass}>
      <div className={frameClass} style={{ borderRadius: background === 'paper' ? 0 : '2px' }}>
        <Image
          src={src}
          alt={alt}
          width={width ?? 1600}
          height={height ?? 900}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 800px"
          className="h-auto w-full"
          style={{ display: 'block' }}
        />
      </div>
      {caption ? (
        <figcaption
          className="mono-upper mt-3 text-[var(--pencil-mid)]"
          style={{ fontSize: '11px', lineHeight: 1.5, letterSpacing: '0.12em' }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
