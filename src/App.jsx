import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'

const HomePage = lazy(() =>
  import('./pages/HomePage').then((module) => ({ default: module.HomePage })),
)
const FavoritesPage = lazy(() =>
  import('./pages/FavoritesPage').then((module) => ({
    default: module.FavoritesPage,
  })),
)

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="glass-card p-4">
            <div className="h-6 w-48 animate-pulse rounded bg-slate-300/70 dark:bg-slate-700/60" />
            <div className="mt-4 h-72 animate-pulse rounded-xl bg-slate-300/60 dark:bg-slate-700/40" />
          </div>
        </div>
      }
    >
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
