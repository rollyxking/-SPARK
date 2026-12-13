import { FAQ } from '../config.js'

export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <h2>FAQ</h2>
        {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
  )
}
