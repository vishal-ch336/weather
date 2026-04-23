import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { useTheme } from '../hooks/useTheme'

export function MainLayout() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

