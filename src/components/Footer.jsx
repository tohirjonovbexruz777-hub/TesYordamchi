export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 text-center text-sm text-muted">
      <p>
        <span className="font-display text-keycap">TesYordamchi</span> — klaviatura yorliqlari bo'yicha yordamchi.
      </p>
      <p className="mt-1">© {new Date().getFullYear()} Barcha huquqlar himoyalangan.</p>
    </footer>
  )
}
