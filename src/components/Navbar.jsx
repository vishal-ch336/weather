import { NavLink } from 'react-router-dom'

const linkBase =
  'rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80'

export function Navbar({ isDark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-300/60 bg-white/70 backdrop-blur transition-colors duration-500 dark:border-white/10 dark:bg-slate-950/70">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 text-slate-950">
            <span className="text-sm font-black">WX</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900 transition-colors dark:text-slate-100">
              Weather Map
            </div>
            <div className="text-xs text-slate-500 transition-colors dark:text-slate-400">
              Interactive weather exploration
            </div>
          </div>
        </NavLink>

        <nav className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${
                isActive
                  ? 'bg-slate-900/10 text-slate-900 dark:bg-white/10 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
              }`
            }
          >
            Map
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `${linkBase} ${
                isActive
                  ? 'bg-slate-900/10 text-slate-900 dark:bg-white/10 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
              }`
            }
          >
            Favorites
          </NavLink>
          <button
            type="button"
            onClick={onToggleTheme}
            className="ml-1 rounded-md border border-slate-300/80 bg-white/60 px-3 py-2 text-sm text-slate-700 transition hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            aria-label="Toggle dark mode"
          >
            {isDark ? 'Light' : 'Dark'}
          </button>
        </nav>
      </div>
    </header>
  )
}

