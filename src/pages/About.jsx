export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-10">
      <h1 className="font-display text-3xl font-semibold text-keycap">Biz haqimizda</h1>
      <p className="mt-4 text-muted">
        <span className="text-keycap font-medium">TesYordamchi</span> — kompyuter foydalanuvchilari uchun
        klaviatura tezkor (goryachiy) klavishalarini tez va oson topib berish maqsadida yaratilgan
        yordamchi loyihasi. Har kuni kompyuterda ishlaganda vaqtni tejaydigan kombinatsiyalarni
        eslab qolish qiyin — shuning uchun TesYordamchi ular haqida tabiiy tilda so'rashga imkon beradi.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-white/5 bg-panel p-6">
          <h2 className="font-display text-lg font-semibold text-keycap">Maqsadimiz</h2>
          <p className="mt-2 text-sm text-muted">
            Har bir foydalanuvchi kompyuterdan maksimal samarali foydalanishi uchun kerakli
            klavishalarni bir soniyada topishiga yordam berish.
          </p>
        </div>
        <div className="rounded-xl border border-white/5 bg-panel p-6">
          <h2 className="font-display text-lg font-semibold text-keycap">Texnologiyalar</h2>
          <p className="mt-2 text-sm text-muted">
            Sayt React va Tailwind CSS asosida qurilgan, tez va yengil ishlaydi hamda barcha
            qurilmalarda moslashuvchan ko'rinishga ega.
          </p>
        </div>
      </div>

      <div className="mt-10 rounded-xl border border-amber/20 bg-amber/5 p-6">
        <h2 className="font-display text-lg font-semibold text-amber">Aloqa</h2>
        <p className="mt-2 text-sm text-muted">
          Takliflaringiz bo'lsa, "Yordamchi" sahifasi orqali bemalol yozib qoldiring — biz doimiy
          ravishda yorliqlar bazasini kengaytirib boramiz.
        </p>
      </div>
    </div>
  )
}
