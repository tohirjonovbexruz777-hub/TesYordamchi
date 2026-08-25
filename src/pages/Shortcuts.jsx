import { useState, useMemo } from 'react'
import KeyBadge from '../components/KeyBadge.jsx'
import { SHORTCUTS, CATEGORIES } from '../data/shortcuts.js'

export default function Shortcuts() {
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState('hammasi')

  const filtered = useMemo(() => {
    return SHORTCUTS.filter((s) => {
      const catOk = activeCat === 'hammasi' || s.category === activeCat
      const q = query.toLowerCase().trim()
      const qOk = !q || s.desc.toLowerCase().includes(q) || s.keys.some((k) => k.toLowerCase().includes(q))
      return catOk && qOk
    })
  }, [query, activeCat])

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-10">
      <h1 className="font-display text-3xl font-semibold text-keycap">Yorliqlar to'plami</h1>
      <p className="mt-2 max-w-xl text-sm text-muted">
        Barcha klaviatura tezkor klavishalari — toifa bo'yicha filtrlang yoki qidiring.
      </p>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Qidirish..."
          className="w-full rounded-xl border border-white/10 bg-panel px-4 py-2.5 text-sm text-keycap outline-none placeholder:text-muted/60 focus:border-amber/50 sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCat('hammasi')}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              activeCat === 'hammasi' ? 'bg-amber text-ink' : 'border border-white/10 text-muted hover:text-keycap'
            }`}
          >
            Hammasi
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                activeCat === c.id ? 'bg-amber text-ink' : 'border border-white/10 text-muted hover:text-keycap'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {filtered.map((s) => (
          <KeyBadge key={s.id} keys={s.keys} desc={s.desc} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-muted">Hech narsa topilmadi.</p>
        )}
      </div>
    </div>
  )
}
