import { POSTS } from '../config.js'
import CopyButton from './CopyButton.jsx'

const intent = (text) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`

export default function Toolkit() {
  return (
    <section id="kit">
      <div className="wrap">
        <h2>Community toolkit</h2>
        <p className="lead">Help spread the energy. Grab the official logo or post a ready-made message in one tap.</p>
        <div className="grid g2">
          <div className="card kit-logo">
            <img src="/assets/logo.jpg" width="140" height="140" loading="lazy" alt="" />
            <div>
              <h3>Official logo</h3>
              <p>Use it for avatars, banners and fan content.</p>
              <a className="btn gold sm" href="/assets/logo.jpg" download="spark-coin-logo.jpg" style={{ marginTop: '.8rem' }}>Download logo</a>
            </div>
          </div>
          <div className="card">
            <h3>Ready-made posts</h3>
            {POSTS.map((p) => (
              <div className="post-row" key={p}>
                <p>{p}</p>
                <div className="cta">
                  <CopyButton text={p} className="btn ghost sm" />
                  <a className="btn gold sm" href={intent(p)} target="_blank" rel="noopener noreferrer">Post on X</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
