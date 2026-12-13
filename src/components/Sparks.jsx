import { useEffect, useRef } from 'react'

// Light floating sparks. Skipped for reduced-motion users, paused when the tab is hidden.
export default function Sparks() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    if (!c || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = c.getContext('2d')
    const dpr = Math.min(devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0, ps = []
    const mk = (init) => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 10, r: Math.random() * 1.6 + 0.4, v: Math.random() * 0.5 + 0.2, a: Math.random() * 0.6 + 0.3, d: Math.random() * 6.28 })
    const reset = () => {
      w = c.clientWidth; h = c.clientHeight
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ps = Array.from({ length: Math.round(Math.min(40, Math.max(14, w / 32))) }, () => mk(true))
    }
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#ffd84a'; ctx.shadowColor = '#f5b400'; ctx.shadowBlur = 8
      for (const p of ps) {
        p.y -= p.v; p.x += Math.sin((p.d += 0.02)) * 0.3
        if (p.y < -10) Object.assign(p, mk(false))
        ctx.globalAlpha = p.a * Math.min(1, p.y / h + 0.2)
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) tick() }
    const ro = new ResizeObserver(reset)
    ro.observe(c); document.addEventListener('visibilitychange', onVis); reset(); tick()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener('visibilitychange', onVis) }
  }, [])
  return <canvas ref={ref} className="sparks" aria-hidden="true" />
}
