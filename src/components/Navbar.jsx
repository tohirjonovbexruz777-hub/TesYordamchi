import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Bosh sahifa' },
  { to: '/yordamchi', label: 'Yordamchi' },
  { to: '/yorliqlar', label: 'Yorliqlar' },
  { to: '/biz-haqimizda', label: 'Biz haqimizda' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-2 font-display text-lg font-semibold text-keycap">
          <span className="key !py-1 !px-2 text-xs">⌘</span>
          TesYordamchi
        </NavLink>
        <nav className="hidden gap-1 sm:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-panel2 text-amber'
                    : 'text-muted hover:text-keycap hover:bg-panel/60'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <NavLink
          to="/yordamchi"
          className="rounded-lg bg-amber px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110 sm:hidden"
        >
          So'rash
        </NavLink>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-white/5 px-4 py-2 sm:hidden">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium ${
                isActive ? 'bg-panel2 text-amber' : 'text-muted'
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
