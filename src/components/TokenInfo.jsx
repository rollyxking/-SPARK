import { CA, SOLSCAN, BUY_URL, TOKENOMICS } from '../config.js'
import CopyButton from './CopyButton.jsx'

export default function TokenInfo() {
  return (
    <section id="token">
      <div className="wrap">
        <h2>Token information</h2>
        <p className="lead">Always verify the contract address here before you buy. This website is the official source.</p>
        <div className="grid g2">
          <div className="card">
            <dl className="info">
              <dt>Token name</dt><dd>SPARK COIN</dd>
              <dt>Ticker</dt><dd>$SPARK</dd>
              <dt>Blockchain</dt><dd>Solana</dd>
            </dl>
            <h3>Contract address</h3>
            <div className="ca"><code>{CA}</code><CopyButton text={CA} /></div>
            <div className="cta">
              <a className="btn ghost sm" href={SOLSCAN} target="_blank" rel="noopener noreferrer">View on Solscan</a>
              <a className="btn gold sm" href={BUY_URL} target="_blank" rel="noopener noreferrer">Buy $SPARK</a>
            </div>
          </div>
          <div className="card">
            <h3>Tokenomics</h3>
            {TOKENOMICS.map(([k, v]) => <div className="ph" key={k}><span>{k}</span><span>{v}</span></div>)}
            <p className="note">Placeholders only. Verified figures will be added by the team. Edit TOKENOMICS in src/config.js.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
