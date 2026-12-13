import { BUY_URL, TELEGRAM, CA } from '../config.js'
import CopyButton from './CopyButton.jsx'
import Sparks from './Sparks.jsx'

const Bolt = ({ cls }) => (
  <svg className={`bolt ${cls}`} viewBox="0 0 24 32" aria-hidden="true"><path fill="currentColor" d="M14 0 2 18h8l-3 14L22 12h-8z" /></svg>
)

export default function Hero() {
  return (
    <section className="hero">
      <Sparks />
      <div className="wrap hero-grid">
        <div>
          <p className="tag">$SPARK on Solana</p>
          <h1>LIGHT UP THE <span>SOLANA ECOSYSTEM.</span></h1>
          <p className="intro">SPARK is more than a coin. It's a community powered by energy, creativity and the belief that strong communities build stronger projects.</p>
          <p className="tag">One Community. One Vision. Unlimited Energy.</p>
          <div className="cta">
            <a className="btn gold" href={BUY_URL} target="_blank" rel="noopener noreferrer">BUY $SPARK</a>
            <a className="btn ghost" href={TELEGRAM} target="_blank" rel="noopener noreferrer">JOIN THE COMMUNITY</a>
          </div>
          <div className="cabar">
            <span>CA</span><code title={CA}>{CA.slice(0, 6)}...{CA.slice(-6)}</code>
            <CopyButton text={CA} className="btn ghost sm" />
          </div>
        </div>
        <div className="mascot">
          <img src="/assets/logo.jpg" width="440" height="440" fetchpriority="high" alt="SPARK COIN logo: a monkey in a hard hat and sunglasses surrounded by golden lightning" />
          <Bolt cls="b1" /><Bolt cls="b2" />
        </div>
      </div>
    </section>
  )
}
