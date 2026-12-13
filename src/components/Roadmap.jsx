import { ROADMAP } from '../config.js'

export default function Roadmap() {
  return (
    <section id="roadmap">
      <div className="wrap">
        <h2>Roadmap</h2>
        <p className="lead">Proposed goals, not completed achievements. The team will update each stage as the project grows.</p>
        <div className="road">
          {ROADMAP.map((s) => (
            <div className="stage" key={s.stage}>
              <small>{s.stage}</small><h3>{s.name}</h3>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
