import { useState } from 'react'

export async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true } catch {
    const ta = document.createElement('textarea')
    ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'
    document.body.appendChild(ta); ta.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { /* ignore */ }
    document.body.removeChild(ta)
    return ok
  }
}

export default function CopyButton({ text, label = 'Copy', className = 'btn gold sm' }) {
  const [s, setS] = useState('')
  const go = async () => { setS((await copyText(text)) ? 'ok' : 'fail'); setTimeout(() => setS(''), 1800) }
  return <button type="button" className={className} onClick={go} aria-live="polite">{s === 'ok' ? 'Copied' : s === 'fail' ? 'Copy failed' : label}</button>
}
