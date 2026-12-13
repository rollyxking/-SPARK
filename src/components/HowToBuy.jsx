import { STEPS, BUY_URL } from '../config.js'

export default function HowToBuy() {
  return (
    <section id="how-to-buy">
      <div className="wrap">
        <h2>How to buy $SPARK</h2>
        <p className="lead">New to Solana? Follow these four steps. Take your time and double-check the contract address.</p>
        <ol className="grid g4 steps">
          {STEPS.map(([t, p], i) => (
            <li className="card" key={t}><span className="num">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>
          ))}
        </ol>
        <div className="cta" style={{ marginTop: '1.6rem' }}>
          <a className="btn gold" href={BUY_URL} target="_blank" rel="noopener noreferrer">BUY $SPARK</a>
        </div>
      </div>
    </section>
  )
}
