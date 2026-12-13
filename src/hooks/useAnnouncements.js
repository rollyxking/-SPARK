import { useEffect, useState } from 'react'

export default function useAnnouncements() {
  const [state, setState] = useState({ status: 'loading', list: [] })
  useEffect(() => {
    fetch('/announcements.json?v=' + Math.floor(Date.now() / 60000))
      .then((r) => r.json())
      .then((list) => setState({ status: 'ok', list: Array.isArray(list) ? list : [] }))
      .catch(() => setState({ status: 'error', list: [] }))
  }, [])
  return state
}
