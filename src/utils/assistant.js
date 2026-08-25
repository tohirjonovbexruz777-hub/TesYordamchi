import { SHORTCUTS, findShortcuts, CATEGORIES } from '../data/shortcuts.js'

function formatShortcut(s) {
  return `${s.keys.join('+')} = ${s.desc}`
}

const GREETINGS = ['salom', 'assalomu', 'hi', 'hello', 'privet', 'ассалому', 'салом']
const HELP_WORDS = ['yordam', 'nima qila olasan', 'help', 'nima bilasan']
const ALL_WORDS = ['barcha', 'hammasi', 'hamma', 'royxat', 'ro\'yxat', 'list', 'все', 'список']

export function getAssistantReply(rawInput) {
  const input = rawInput.toLowerCase().trim()

  if (!input) {
    return "Savolingizni yozing — masalan: \"nusxa olish klavishasi qanday?\" yoki \"Ctrl+C nima qiladi?\""
  }

  if (GREETINGS.some((g) => input.includes(g))) {
    return "Salom! Men TesYordamchiman 👋 Sizga kompyuterdagi tezkor (goryachiy) klavishalarni topib beraman. Masalan: \"nusxa olish qanday?\", \"bekor qilish klavishasi\" yoki \"barcha klavishalarni ko'rsat\" deb yozing."
  }

  if (HELP_WORDS.some((w) => input.includes(w))) {
    return "Men klaviatura tezkor klavishalari bo'yicha yordam beraman. Amal nomini yozing (nusxa olish, qo'yish, saqlash, yangi tab va h.k.) yoki to'g'ridan-to'g'ri \"Ctrl+C\" kabi kombinatsiyani yuboring."
  }

  if (ALL_WORDS.some((w) => input.includes(w)) && (input.includes('klavish') || input.includes('shortcut') || input.includes('yorliq'))) {
    const lines = SHORTCUTS.slice(0, 12).map(formatShortcut)
    return `Eng ko'p ishlatiladigan klavishalar:\n\n${lines.join('\n')}\n\nTo'liq ro'yxatni "Yorliqlar" sahifasida ko'rishingiz mumkin.`
  }

  // Category match
  const catMatch = CATEGORIES.find((c) => input.includes(c.label.toLowerCase().split(' ')[0].toLowerCase()) || input.includes(c.id))
  if (catMatch) {
    const items = SHORTCUTS.filter((s) => s.category === catMatch.id)
    const lines = items.map(formatShortcut)
    return `${catMatch.label} bo'limi klavishalari:\n\n${lines.join('\n')}`
  }

  const matches = findShortcuts(input)
  if (matches.length > 0) {
    if (matches.length === 1) {
      return `${formatShortcut(matches[0])}`
    }
    const lines = matches.slice(0, 8).map(formatShortcut)
    return `Topilgan klavishalar:\n\n${lines.join('\n')}`
  }

  return "Afsuski, bu bo'yicha aniq javob topilmadi 🤔 Boshqacha so'z bilan urinib ko'ring (masalan: \"saqlash\", \"nusxa olish\", \"yangi tab\") yoki \"Yorliqlar\" sahifasidagi to'liq ro'yxatni ko'ring."
}
