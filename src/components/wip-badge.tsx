/**
 * WipBadge — marcador inline pra item de listing em estado 'wip'.
 *
 * Voz humana: "rascunho" (lowercase). Anti-padrão evitado: "EM CONSTRUÇÃO"
 * (remete a obra civil corporativa, fora do vocabulário do site).
 *
 * Visual: mono-upper, border dashed pencil-light pra sinalizar "ainda não
 * fechou". Acessível (texto + forma, não só cor).
 */
export function WipBadge() {
  return (
    <span
      aria-label="rascunho — ainda em construção"
      className="inline-flex items-center border border-dashed border-[var(--line-strong)] px-2 py-0.5 mono-upper text-[var(--pencil-mid)]"
      style={{ fontSize: '10px', borderRadius: '2px' }}
    >
      rascunho
    </span>
  )
}
