import { useEffect, useState } from 'react'
import { NAV, BUY_URL } from '../config.js'

export default function Nav() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [])
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="#top"><img src="/assets/favicon.png" alt="" width="38" height="38" />SPARK COIN</a>
        <nav aria-label="Main">{NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <a className="btn gold sm" href={BUY_URL} target="_blank" rel="noopener noreferrer">BUY $SPARK</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>Menu</button>
      </div>
      <div id="mobile-nav" className={open ? 'open' : ''}>
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
    </header>
  )
}
