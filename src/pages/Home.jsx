import { Link } from 'react-router-dom'
import KeyBadge from '../components/KeyBadge.jsx'
import { SHORTCUTS } from '../data/shortcuts.js'

const featured = SHORTCUTS.slice(0, 6)

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-xs font-medium text-amber">
              Klaviatura bo'yicha aqlli yordamchi
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-keycap sm:text-5xl">
              Har bir tugma <br /> kombinatsiyasini <br />
              <span className="text-amber">bir savolda</span> toping.
            </h1>
            <p className="mt-5 max-w-md text-muted">
              TesYordamchi — kompyuteringizda vaqtni tejaydigan tezkor (goryachiy) klavishalarni
              tabiiy tilda so'rab, zudlik bilan javob oladigan yordamchi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/yordamchi"
                className="rounded-lg bg-amber px-6 py-3 font-semibold text-ink transition hover:brightness-110"
              >
                Yordamchidan so'rash
              </Link>
              <Link
                to="/yorliqlar"
                className="rounded-lg border border-white/10 px-6 py-3 font-semibold text-keycap transition hover:border-white/30"
              >
                Barcha yorliqlarni ko'rish
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-panel/60 p-6 shadow-2xl">
            <div className="mb-4 flex items-center gap-2 text-xs text-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-mint/70"></span>
              TesYordamchi javob bermoqda
            </div>
            <div className="space-y-2 rounded-xl bg-ink/60 p-4 font-mono text-sm">
              <p className="text-muted">&gt; nusxa olish qanday?</p>
              <p className="text-keycap">Ctrl+C = Nusxa olish (copy)</p>
              <p className="mt-3 text-muted">&gt; qo'yish-chi?</p>
              <p className="text-keycap">Ctrl+V = Qo'yish (paste)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured shortcuts */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-keycap">Eng ko'p qidirilganlar</h2>
            <p className="mt-1 text-sm text-muted">Har kuni foydali bo'ladigan klavishalar</p>
          </div>
          <Link to="/yorliqlar" className="text-sm font-medium text-amber hover:underline">
            Hammasini ko'rish →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {featured.map((s) => (
            <KeyBadge key={s.id} keys={s.keys} desc={s.desc} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-white/5 bg-panel/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-2xl font-semibold text-keycap">Qanday ishlaydi</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { n: '1', t: 'Savol bering', d: 'Amal nomini yoki klavish kombinatsiyasini yozing.' },
              { n: '2', t: 'Javob oling', d: 'Yordamchi mos klavishalarni darhol topib beradi.' },
              { n: '3', t: "Qo'llang", d: "Ko'rsatilgan tugmalarni bosib, vaqtingizni tejang." },
            ].map((step) => (
              <div key={step.n} className="rounded-xl border border-white/5 bg-panel p-6">
                <span className="key !bg-panel2 !text-amber !shadow-none border border-amber/30">{step.n}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-keycap">{step.t}</h3>
                <p className="mt-2 text-sm text-muted">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
