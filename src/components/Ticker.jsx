const SLOGANS = ['ONE COMMUNITY', 'ONE VISION', 'UNLIMITED ENERGY', 'LIGHT UP SOLANA']

// Live figures appear only when real DexScreener data is loaded; slogans always show.
export default function Ticker({ market }) {
  const { pair } = market
  const live = []
  if (pair) {
    const n = Number(pair.priceUsd)
    if (n) live.push(`$SPARK ${n < 0.01 ? '$' + n.toPrecision(4) : '$' + n.toFixed(4)}`)
    const c = pair.priceChange?.h24
    if (c != null) live.push(`24H ${c > 0 ? '+' : ''}${c}%`)
  }
  const items = [...live, ...SLOGANS]
  const row = (k) => (
    <div className="ticker-row" aria-hidden={k > 0} key={k}>
      {items.concat(items).map((t, i) => <span key={i}>{t}<i>&#9889;</i></span>)}
    </div>
  )
  return <div className="ticker" aria-label="SPARK highlights">{row(0)}{row(1)}</div>
}
