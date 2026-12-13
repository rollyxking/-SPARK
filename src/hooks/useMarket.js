import { useEffect, useState } from 'react'
import { DEX_API } from '../config.js'

// status: 'loading' | 'ok' | 'error'
export default function useMarket(interval = 30000) {
  const [state, setState] = useState({ status: 'loading', pair: null, updated: null })
  useEffect(() => {
    let alive = true
    const load = async () => {
      try {
        const r = await fetch(DEX_API, { cache: 'no-store' })
        if (!r.ok) throw new Error(r.status)
        const pairs = ((await r.json()).pairs || []).filter((p) => p.chainId === 'solana')
        if (!pairs.length) throw new Error('no pairs')
        pairs.sort((a, b) => (b.liquidity?.usd || 0) - (a.liquidity?.usd || 0))
        if (alive) setState({ status: 'ok', pair: pairs[0], updated: new Date() })
      } catch {
        if (alive) setState((s) => ({ ...s, status: 'error' }))
      }
    }
    load()
    const id = setInterval(load, interval)
    return () => { alive = false; clearInterval(id) }
  }, [interval])
  return state
}
