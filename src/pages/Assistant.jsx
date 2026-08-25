import { useState, useRef, useEffect } from 'react'
import { getAssistantReply } from '../utils/assistant.js'

const SUGGESTIONS = [
  'Nusxa olish qanday?',
  "Qo'yish klavishasi",
  'Bekor qilish',
  'Yangi tab ochish',
  'Barcha klavishalarni ko\'rsat',
]

const initialMessages = [
  {
    role: 'assistant',
    text: "Salom! Men TesYordamchiman 👋 Menga klaviatura tezkor klavishalari haqida savol bering — masalan \"nusxa olish qanday?\" yoki \"Ctrl+C nima qiladi?\"",
  },
]

export default function Assistant() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  function send(text) {
    const trimmed = text.trim()
    if (!trimmed) return
    setMessages((m) => [...m, { role: 'user', text: trimmed }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      const reply = getAssistantReply(trimmed)
      setMessages((m) => [...m, { role: 'assistant', text: reply }])
      setTyping(false)
    }, 450)
  }

  function handleSubmit(e) {
    e.preventDefault()
    send(input)
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col px-4 pb-10 pt-8 sm:px-6">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-keycap">Yordamchi</h1>
        <p className="mt-1 text-sm text-muted">
          Kerakli amalni yozing — men mos klaviatura yorlig'ini topib beraman.
        </p>
      </div>

      <div className="flex h-[60vh] flex-col rounded-2xl border border-white/5 bg-panel/60">
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-amber text-ink'
                    : 'bg-panel2 text-keycap border border-white/5'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-white/5 bg-panel2 px-4 py-3 text-sm text-muted">
                yozmoqda...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-white/5 p-3">
          <div className="mb-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted transition hover:border-amber/40 hover:text-amber"
              >
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Savolingizni yozing..."
              className="flex-1 rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm text-keycap outline-none placeholder:text-muted/60 focus:border-amber/50"
            />
            <button
              type="submit"
              className="rounded-xl bg-amber px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
            >
              Yuborish
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
