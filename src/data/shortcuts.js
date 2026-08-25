// Klaviatura tezkor (goryachiy) klavishalar bazasi
// Har bir yozuv: keys, tavsif (uz), toifasi, kalit so'zlar (qidiruv uchun)

export const CATEGORIES = [
  { id: 'umumiy', label: 'Umumiy (Windows)' },
  { id: 'matn', label: 'Matn bilan ishlash' },
  { id: 'brauzer', label: 'Brauzer' },
  { id: 'fayl', label: 'Fayl tizimi' },
  { id: 'mac', label: 'macOS' },
]

export const SHORTCUTS = [
  // Umumiy
  { id: 'copy', keys: ['Ctrl', 'C'], desc: 'Nusxa olish (copy)', category: 'umumiy', tags: ['copy', 'nusxa', 'nusxa olish', 'kopirovat', 'скопировать'] },
  { id: 'paste', keys: ['Ctrl', 'V'], desc: 'Qo\'yish (paste)', category: 'umumiy', tags: ['paste', 'qoyish', 'вставить', 'insert'] },
  { id: 'cut', keys: ['Ctrl', 'X'], desc: 'Kesish (cut)', category: 'umumiy', tags: ['cut', 'kesish', 'вырезать'] },
  { id: 'undo', keys: ['Ctrl', 'Z'], desc: 'Bekor qilish (undo)', category: 'umumiy', tags: ['undo', 'bekor', 'orqaga', 'отменить'] },
  { id: 'redo', keys: ['Ctrl', 'Y'], desc: 'Qaytadan bajarish (redo)', category: 'umumiy', tags: ['redo', 'qaytarish', 'вернуть'] },
  { id: 'selectall', keys: ['Ctrl', 'A'], desc: 'Hammasini belgilash', category: 'umumiy', tags: ['select all', 'hammasi', 'belgilash', 'выделить всё'] },
  { id: 'save', keys: ['Ctrl', 'S'], desc: 'Saqlash', category: 'umumiy', tags: ['save', 'saqlash', 'сохранить'] },
  { id: 'print', keys: ['Ctrl', 'P'], desc: 'Chop etish (print)', category: 'umumiy', tags: ['print', 'chop etish', 'печать'] },
  { id: 'find', keys: ['Ctrl', 'F'], desc: 'Qidirish', category: 'umumiy', tags: ['find', 'qidirish', 'найти', 'search'] },
  { id: 'newwindow', keys: ['Ctrl', 'N'], desc: 'Yangi oyna ochish', category: 'umumiy', tags: ['new window', 'yangi oyna', 'новое окно'] },
  { id: 'close', keys: ['Alt', 'F4'], desc: 'Oynani yopish', category: 'umumiy', tags: ['close', 'yopish', 'закрыть'] },
  { id: 'switchapp', keys: ['Alt', 'Tab'], desc: 'Dasturlar orasida almashish', category: 'umumiy', tags: ['switch', 'almashish', 'переключение', 'tab switch'] },
  { id: 'desktop', keys: ['Win', 'D'], desc: 'Ish stoliga qaytish', category: 'umumiy', tags: ['desktop', 'ish stoli', 'рабочий стол'] },
  { id: 'lock', keys: ['Win', 'L'], desc: 'Kompyuterni bloklash', category: 'umumiy', tags: ['lock', 'bloklash', 'блокировка'] },
  { id: 'taskmgr', keys: ['Ctrl', 'Shift', 'Esc'], desc: 'Task Manager (vazifalar menejeri)', category: 'umumiy', tags: ['task manager', 'vazifalar', 'диспетчер задач'] },
  { id: 'screenshot', keys: ['Win', 'Shift', 'S'], desc: 'Ekran skrinshoti olish', category: 'umumiy', tags: ['screenshot', 'skrinshot', 'снимок экрана'] },
  { id: 'rename', keys: ['F2'], desc: 'Faylni qayta nomlash', category: 'umumiy', tags: ['rename', 'nomlash', 'переименовать'] },
  { id: 'refresh', keys: ['F5'], desc: 'Yangilash (refresh)', category: 'umumiy', tags: ['refresh', 'yangilash', 'обновить'] },
  { id: 'delete', keys: ['Delete'], desc: "O'chirish", category: 'umumiy', tags: ['delete', 'ochirish', 'удалить'] },
  { id: 'permdelete', keys: ['Shift', 'Delete'], desc: "Butunlay o'chirish (savatga tashlamasdan)", category: 'umumiy', tags: ['permanent delete', 'butunlay ochirish'] },

  // Matn bilan ishlash
  { id: 'bold', keys: ['Ctrl', 'B'], desc: "Qalin shrift (bold)", category: 'matn', tags: ['bold', 'qalin', 'жирный'] },
  { id: 'italic', keys: ['Ctrl', 'I'], desc: 'Qiya shrift (italic)', category: 'matn', tags: ['italic', 'qiya', 'курсив'] },
  { id: 'underline', keys: ['Ctrl', 'U'], desc: "Tagiga chizish (underline)", category: 'matn', tags: ['underline', 'tagiga chizish', 'подчеркнуть'] },
  { id: 'newline', keys: ['Shift', 'Enter'], desc: 'Qatorni ko\'chirish (yangi paragrafsiz)', category: 'matn', tags: ['new line', 'qator kochirish'] },
  { id: 'wordjump', keys: ['Ctrl', '→'], desc: 'Bir so\'z oldinga o\'tish', category: 'matn', tags: ['word jump', 'soz otish'] },
  { id: 'selectword', keys: ['Ctrl', 'Shift', '→'], desc: "So'zni belgilash", category: 'matn', tags: ['select word', 'soz belgilash'] },
  { id: 'home', keys: ['Home'], desc: 'Qator boshiga o\'tish', category: 'matn', tags: ['home', 'qator boshi'] },
  { id: 'end', keys: ['End'], desc: 'Qator oxiriga o\'tish', category: 'matn', tags: ['end', 'qator oxiri'] },
  { id: 'docstart', keys: ['Ctrl', 'Home'], desc: 'Hujjat boshiga o\'tish', category: 'matn', tags: ['document start', 'hujjat boshi'] },

  // Brauzer
  { id: 'newtab', keys: ['Ctrl', 'T'], desc: 'Yangi tab (oyna) ochish', category: 'brauzer', tags: ['new tab', 'yangi tab', 'новая вкладка'] },
  { id: 'closetab', keys: ['Ctrl', 'W'], desc: "Tabni yopish", category: 'brauzer', tags: ['close tab', 'tab yopish', 'закрыть вкладку'] },
  { id: 'reopentab', keys: ['Ctrl', 'Shift', 'T'], desc: "Yopilgan tabni qayta ochish", category: 'brauzer', tags: ['reopen tab', 'tabni qaytarish'] },
  { id: 'nexttab', keys: ['Ctrl', 'Tab'], desc: 'Keyingi tabga o\'tish', category: 'brauzer', tags: ['next tab', 'keyingi tab'] },
  { id: 'addressbar', keys: ['Ctrl', 'L'], desc: 'Manzil satriga o\'tish', category: 'brauzer', tags: ['address bar', 'manzil satri'] },
  { id: 'incognito', keys: ['Ctrl', 'Shift', 'N'], desc: 'Maxfiy (incognito) rejim', category: 'brauzer', tags: ['incognito', 'maxfiy rejim', 'инкогнито'] },
  { id: 'bookmark', keys: ['Ctrl', 'D'], desc: "Sahifani xatcho'p qilish", category: 'brauzer', tags: ['bookmark', 'xatchop'] },
  { id: 'devtools', keys: ['F12'], desc: 'Ishlab chiquvchi vositalari (DevTools)', category: 'brauzer', tags: ['devtools', 'developer tools'] },
  { id: 'hardrefresh', keys: ['Ctrl', 'Shift', 'R'], desc: 'Keshsiz yangilash', category: 'brauzer', tags: ['hard refresh', 'keshsiz yangilash'] },

  // Fayl tizimi
  { id: 'newfolder', keys: ['Ctrl', 'Shift', 'N'], desc: 'Yangi papka yaratish', category: 'fayl', tags: ['new folder', 'yangi papka', 'новая папка'] },
  { id: 'explorer', keys: ['Win', 'E'], desc: 'Fayl explorerni ochish', category: 'fayl', tags: ['explorer', 'fayl menejeri', 'проводник'] },
  { id: 'properties', keys: ['Alt', 'Enter'], desc: 'Fayl xususiyatlarini ko\'rish', category: 'fayl', tags: ['properties', 'xususiyat', 'свойства'] },

  // macOS
  { id: 'mac-copy', keys: ['Cmd', 'C'], desc: 'Nusxa olish (macOS)', category: 'mac', tags: ['mac copy', 'command c'] },
  { id: 'mac-paste', keys: ['Cmd', 'V'], desc: 'Qo\'yish (macOS)', category: 'mac', tags: ['mac paste', 'command v'] },
  { id: 'mac-spotlight', keys: ['Cmd', 'Space'], desc: 'Spotlight qidiruvini ochish', category: 'mac', tags: ['spotlight', 'mac search'] },
  { id: 'mac-screenshot', keys: ['Cmd', 'Shift', '4'], desc: 'Ekranning bir qismidan skrinshot', category: 'mac', tags: ['mac screenshot', 'skrinshot mac'] },
  { id: 'mac-force-quit', keys: ['Cmd', 'Option', 'Esc'], desc: 'Dasturni majburiy yopish', category: 'mac', tags: ['force quit', 'majburiy yopish'] },
]

export function findShortcuts(query) {
  const q = query.toLowerCase().trim()
  if (!q) return []
  return SHORTCUTS.filter((s) => {
    const inDesc = s.desc.toLowerCase().includes(q)
    const inTags = s.tags.some((t) => t.includes(q) || q.includes(t))
    const inKeys = s.keys.some((k) => k.toLowerCase() === q)
    return inDesc || inTags || inKeys
  })
}
