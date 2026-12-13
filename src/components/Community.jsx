import { TELEGRAM, X_URL } from '../config.js'

export default function Community() {
  return (
    <section id="community">
      <div className="wrap">
        <div className="comm">
          <img src="/assets/logo.jpg" width="170" height="170" loading="lazy" alt="SPARK COIN mascot" />
          <div>
            <h2>THE ENERGY STARTS WITH US.</h2>
            <p className="lead" style={{ marginInline: 0 }}>SPARK is only as strong as the people in it. Join the chat, follow the news and bring your own energy.</p>
            <div className="cta">
              <a className="btn gold" href={TELEGRAM} target="_blank" rel="noopener noreferrer">JOIN TELEGRAM</a>
              <a className="btn ghost" href={X_URL} target="_blank" rel="noopener noreferrer">FOLLOW ON X</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
