'use client'

import { useEffect } from 'react'

/**
 * ScrollProvider — integra Lenis (smooth scroll) com GSAP ScrollTrigger.
 *
 * - Lazy load via `import()` dinâmico: 0 bytes no bundle inicial; carrega
 *   só após hidratação. Mantém Lighthouse intacto.
 * - `prefers-reduced-motion` desliga TUDO (smooth scroll + ScrollTrigger).
 * - Integra Lenis ↔ ScrollTrigger: Lenis dirige o scroll, ScrollTrigger
 *   consulta a posição via ticker do GSAP.
 * - Centraliza ScrollTrigger.refresh() via evento `mg:needs-st-refresh`
 *   debounced em rIC — evita N² em N sections × M triggers.
 *
 * Coexiste com Motion (motion/react). Convenção:
 * - Motion: entrada de componente, hover, micro-interações
 * - GSAP + ScrollTrigger: scroll-locked, scrub, pin, timeline complexa
 */
export function ScrollProvider() {
  useEffect(() => {
    let lenis: { raf: (time: number) => void; destroy: () => void; on: (e: string, cb: () => void) => void } | null = null
    let tickerFn: ((time: number) => void) | null = null
    let cancelled = false
    let refreshTimer: number | null = null
    let onNeedsRefresh: (() => void) | null = null

    async function init() {
      if (typeof window === 'undefined') return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])

      if (cancelled) return

      gsap.registerPlugin(ScrollTrigger)

      // Debounced ScrollTrigger.refresh — agrupa pedidos vindos de
      // ConstructionSection. rIC quando disponível; fallback setTimeout.
      // Janela 100ms (setTimeout) / timeout 200ms (rIC).
      onNeedsRefresh = () => {
        if (refreshTimer !== null) return
        const schedule = (cb: () => void) => {
          // `typeof` check evita narrowing pra `never` no else branch — em
          // lib.dom recente, `Window` já declara requestIdleCallback, então
          // `'foo' in window` é sempre true e remove o else inteiro.
          if (typeof window.requestIdleCallback === 'function') {
            refreshTimer = window.requestIdleCallback(() => { cb() }, { timeout: 200 }) as unknown as number
          } else {
            refreshTimer = window.setTimeout(cb, 100)
          }
        }
        schedule(() => {
          ScrollTrigger.refresh()
          refreshTimer = null
        })
      }
      window.addEventListener('mg:needs-st-refresh', onNeedsRefresh)

      // Refresh inicial pra cobrir ConstructionSections que dispararam o
      // evento antes do listener estar attachado (Lenis lazy load pendente).
      ScrollTrigger.refresh()

      lenis = new Lenis({
        duration: 1.15,
        // ease-out-expo — casa com `--ease-out-expo` do CSS pra coerência
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      }) as typeof lenis

      lenis?.on('scroll', ScrollTrigger.update)

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(tickerFn)
      gsap.ticker.lagSmoothing(0)
    }

    init()

    return () => {
      cancelled = true
      if (onNeedsRefresh) {
        window.removeEventListener('mg:needs-st-refresh', onNeedsRefresh)
      }
      if (refreshTimer !== null) {
        if (typeof window.cancelIdleCallback === 'function') {
          window.cancelIdleCallback(refreshTimer)
        } else {
          window.clearTimeout(refreshTimer)
        }
      }
      lenis?.destroy()
      if (tickerFn) {
        // Import dinâmico do gsap pra remover o ticker sem manter referência hard
        import('gsap').then(({ gsap }) => {
          if (tickerFn) gsap.ticker.remove(tickerFn)
        })
      }
    }
  }, [])

  return null
}
