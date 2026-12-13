import useAnnouncements from '../hooks/useAnnouncements.js'

export default function Announcements() {
  const { status, list } = useAnnouncements()
  return (
    <section id="news">
      <div className="wrap">
        <h2>Announcements</h2>
        <p className="lead">Official updates from the SPARK team.</p>
        <div className="grid g2">
          {status === 'loading' && <p className="note">Loading updates...</p>}
          {status === 'error' && <p className="note">Updates are unavailable right now. Check our X account for the latest news.</p>}
          {status === 'ok' && !list.length && <p className="note">No announcements yet. Follow us on X for the latest.</p>}
          {list.map((a, i) => (
            <article className="card post" key={i}>
              <time>{a.date}</time>{a.tag && <span className="t">{a.tag}</span>}
              <h3 style={{ marginTop: '.5rem' }}>{a.title}</h3><p>{a.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
