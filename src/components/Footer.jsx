import { TELEGRAM, X_URL, SOLSCAN, DEX_PAGE } from '../config.js'

export default function Footer() {
  const o = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <footer>
      <div className="wrap">
        <strong style={{ color: 'var(--gold2)' }}>SPARK COIN ($SPARK)</strong>
        <div className="flinks">
          <a href={TELEGRAM} {...o}>Telegram</a><a href={X_URL} {...o}>X</a>
          <a href={SOLSCAN} {...o}>Solscan</a><a href={DEX_PAGE} {...o}>DexScreener</a>
        </div>
        <p>SPARK is a community project. Nothing on this site is financial advice. Always verify the contract address in the Token section and only use the official links on this page.</p>
      </div>
    </footer>
  )
}
