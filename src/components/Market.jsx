import { DEX_EMBED, DEX_PAGE } from '../config.js'

const usd = (n) => n == null ? '-' : n >= 1e9 ? `$${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `$${(n / 1e3).toFixed(1)}K` : `$${Number(n).toFixed(2)}`
const price = (p) => { const n = Number(p); if (!n) return '-'; return n < 0.01 ? `$${n.toPrecision(4)}` : `$${n.toFixed(4)}` }

export default function Market({ market }) {
  const { status, pair, updated } = market
  const chg = pair?.priceChange?.h24
  const stats = pair ? [
    ['Price (USD)', price(pair.priceUsd)],
    ['24h change', chg == null ? '-' : `${chg > 0 ? '+' : ''}${chg}%`, chg > 0 ? 'up' : chg < 0 ? 'down' : ''],
    ['Market cap', usd(pair.marketCap ?? pair.fdv)],
    ['Liquidity', usd(pair.liquidity?.usd)],
    ['24h volume', usd(pair.volume?.h24)],
    ['24h buys', pair.txns?.h24?.buys ?? '-', 'up'],
    ['24h sells', pair.txns?.h24?.sells ?? '-', 'down'],
  ] : []
  const showStats = status === 'ok' || (status === 'error' && pair)
  return (
    <section id="market">
      <div className="wrap">
        <h2>Live market data</h2>
        <p className="lead">Live numbers come from DexScreener and refresh every 30 seconds.</p>
        <p className={`status ${status === 'error' ? 'err' : ''}`} role="status">
          {status === 'loading' && 'Loading market data...'}
          {status === 'ok' && `Updated ${updated.toLocaleTimeString()} via DexScreener`}
          {status === 'error' && (pair ? 'Could not refresh. Showing the last data received. Retrying automatically.' : 'Live market data is unavailable right now. Retrying automatically. The chart below may still load.')}
        </p>
        {showStats && (
          <div className="grid g4 mstats">
            {stats.map(([k, v, c]) => <div className="stat" key={k}><small>{k}</small><b className={c}>{v}</b></div>)}
            <div className="stat"><small>Source</small><b><a href={pair.url || DEX_PAGE} target="_blank" rel="noopener noreferrer" style={{ fontSize: '1rem' }}>DexScreener</a></b></div>
          </div>
        )}
        <div className="chart"><iframe title="SPARK price chart on DexScreener" src={DEX_EMBED} loading="lazy" referrerPolicy="no-referrer" /></div>
        <a className="btn ghost sm chart-link" href={pair?.url || DEX_PAGE} target="_blank" rel="noopener noreferrer">Open full chart on DexScreener</a>
        <p className="note">Market data is informational and not financial advice. Crypto is volatile. Do your own research.</p>
      </div>
    </section>
  )
}
