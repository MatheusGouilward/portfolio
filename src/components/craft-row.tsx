import Link from 'next/link'
import type { Craft } from '@/lib/crafts'

/**
 * CraftRow — dialeto "diário técnico / terminal" da home (§22.1 REFAZER).
 *
 * Renderiza cada experimento como uma linha de saída do `git log --oneline`:
 *   <hash7>  feat: <título>                       <data>
 *            [tag1] [tag2]                        [wip]
 *   ─────────────────────────────────────────────────────
 *
 * Em /craft index continua sendo <CraftCard>. Este vive na home.
 *
 * ANIMAÇÃO: este componente é puro render. A coordenação da seção inteira
 * (typewriter + scramble decrypt em fase única) vive em <TerminalTypewriter>,
 * inserido como sibling dentro da <ConstructionSection> craft em page.tsx.
 *
 * Marcações:
 * - `data-tw-line` em cada linha lógica do terminal (uma sweep clipPath por linha)
 * - `data-scramble="hash|title|date|tags|wip"` em targets que decryptam na fase 2
 */
export function CraftRow({ craft }: { craft: Craft }) {
  const hash = fakeHash(craft.slug)
  const isWip = craft.status === 'wip'

  return (
    <li className="block">
      <Link
        href={`/craft/${craft.slug}`}
        className="block py-2 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out-quart)] hover:bg-[var(--paper-2)]"
      >
        {/* Mobile (<md): hash + data + wip numa linha de meta no topo */}
        <div
          data-tw-line
          className="flex items-baseline gap-3 text-[13px] md:hidden"
        >
          <span data-scramble="hash" className="font-mono text-[var(--pencil-mid)]">
            {hash}
          </span>
          <time
            dateTime={craft.publishedAt}
            data-scramble="date"
            className="font-mono text-[var(--pencil-mid)] tabular-nums"
          >
            {formatDateShort(craft.publishedAt)}
          </time>
          {isWip ? (
            <span
              data-scramble="wip"
              className="font-mono text-[12px] uppercase text-[var(--pencil-darkest)]"
            >
              [wip]
            </span>
          ) : null}
        </div>

        {/* Linha principal: hash (md+) · feat: título · data (md+) */}
        <div
          data-tw-line
          className="mt-1 grid grid-cols-1 gap-y-0 text-[13px] md:mt-0 md:grid-cols-[80px_1fr_auto] md:items-baseline md:gap-x-4"
        >
          <span data-scramble="hash" className="hidden font-mono text-[var(--pencil-mid)] md:inline">
            {hash}
          </span>
          <span className="md:truncate">
            <span className="font-mono text-[var(--pencil-mid)]">feat: </span>
            <span
              data-scramble="title"
              className="text-[18px] font-medium leading-snug text-[var(--pencil-darkest)]"
            >
              {craft.title}
            </span>
          </span>
          <time
            dateTime={craft.publishedAt}
            data-scramble="date"
            className="hidden font-mono text-[var(--pencil-mid)] tabular-nums md:inline"
          >
            {formatDateShort(craft.publishedAt)}
          </time>
        </div>

        {/* Linha de tags: em mobile flex wrap; em md+ grid com [wip] à direita */}
        <div
          data-tw-line
          className="mt-1 grid grid-cols-1 md:grid-cols-[80px_1fr_auto] md:gap-x-4"
        >
          <span aria-hidden className="hidden md:block" />
          <span
            data-scramble="tags"
            className="font-mono text-[12px] text-[var(--pencil-light)]"
          >
            {craft.tags.map((t) => `[${t}]`).join(' ')}
          </span>
          {isWip ? (
            <span
              data-scramble="wip"
              className="hidden font-mono text-[12px] uppercase text-[var(--pencil-darkest)] md:inline"
            >
              [wip]
            </span>
          ) : (
            <span aria-hidden className="hidden md:block" />
          )}
        </div>
      </Link>

      {/* Divisor ASCII puro — não border CSS (spec §22.1). Último item esconde. */}
      <div
        aria-hidden
        className="overflow-hidden whitespace-nowrap font-mono text-[13px] leading-none text-[var(--pencil-faint)] last:hidden"
        style={{ height: '13px' }}
      >
        {'─'.repeat(200)}
      </div>
    </li>
  )
}

/**
 * Hash hex determinístico de 7 chars a partir do slug — parece SHA mas é fake.
 * Mesmo slug sempre gera mesmo hash entre builds.
 */
function fakeHash(slug: string): string {
  let h = 5381
  for (let i = 0; i < slug.length; i++) {
    h = (h * 33) ^ slug.charCodeAt(i)
  }
  return (h >>> 0).toString(16).slice(0, 7).padStart(7, '0')
}

const MONTHS_PT_LOWER = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
]

/** Formato curto pt-BR: "18 mai 26". */
function formatDateShort(iso: string): string {
  const [year, month, day] = iso.split('-')
  return `${day} ${MONTHS_PT_LOWER[parseInt(month, 10) - 1]} ${year.slice(2)}`
}
