const ITEMS = [
  ['Identity', 'A hard-hat mascot, a bolt of lightning and a name that says what we do: start something and keep it burning.'],
  ['Vision', 'A strong, welcoming community that brings people together around a shared vision and grows steadily over time.'],
  ['Mission', 'Build a brand people recognize, support community-driven growth and develop the SPARK community for the long term.'],
]
export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <h2>About SPARK</h2>
        <p className="lead">SPARK is a Solana community project built around one idea: energy spreads when people share it. We're here to grow a recognizable brand and a community that sticks around.</p>
        <div className="grid g3">
          {ITEMS.map(([t, p]) => <div className="card" key={t}><h3>{t}</h3><p>{p}</p></div>)}
        </div>
      </div>
    </section>
  )
}
