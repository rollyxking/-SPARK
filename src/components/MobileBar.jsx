import { BUY_URL, TELEGRAM, X_URL } from '../config.js'

export default function MobileBar() {
  const o = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <div className="mbar" role="navigation" aria-label="Quick actions">
      <a className="btn gold" href={BUY_URL} {...o}>BUY</a>
      <a className="btn ghost" href={TELEGRAM} {...o}>TELEGRAM</a>
      <a className="btn ghost" href={X_URL} {...o}>X</a>
    </div>
  )
}
