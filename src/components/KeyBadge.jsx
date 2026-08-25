export default function KeyBadge({ keys, desc }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-panel px-4 py-3 transition hover:border-amber/30">
      <div className="flex flex-wrap items-center">
        {keys.map((k, i) => (
          <span key={i} className="flex items-center">
            <span className="key">{k}</span>
            {i < keys.length - 1 && <span className="key-plus">+</span>}
          </span>
        ))}
      </div>
      <span className="text-right text-sm text-muted">{desc}</span>
    </div>
  )
}
