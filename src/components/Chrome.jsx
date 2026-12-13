import { useEffect, useState } from 'react'

// Scroll progress bar + back-to-top button
export default function Chrome() {
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight
        setP(max > 0 ? scrollY / max : 0)
      })
    }
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />
      <a className={`totop ${scrollY > 600 || p > 0.08 ? 'show' : ''}`} href="#top" aria-label="Back to top">&#8593;</a>
    </>
  )
}
