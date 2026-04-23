import { useEffect, useMemo, useState } from 'react'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { geocodeQuery } from '../services'

export function SearchBar({ onLocationSelect }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const debouncedQuery = useDebouncedValue(query, 450)

  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.trim().length < 2) return

    const controller = new AbortController()

    async function loadSuggestions() {
      setLoading(true)
      setError(null)
      try {
        const results = await geocodeQuery(debouncedQuery, {
          limit: 6,
          signal: controller.signal,
        })
        setSuggestions(results)
        setIsOpen(true)
      } catch (requestError) {
        if (requestError.name === 'AbortError') return
        setSuggestions([])
        setError(requestError.message || 'Unable to fetch suggestions.')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSuggestions()
    return () => controller.abort()
  }, [debouncedQuery])

  const helperText = useMemo(() => {
    if (error) return error
    if (loading) return 'Searching locations...'
    if (!query.trim()) return 'Type at least 2 letters to search locations.'
    if (suggestions.length === 0) return 'No matching locations found.'
    return 'Choose a location to move the map.'
  }, [error, loading, query, suggestions.length])

  const handleSelectSuggestion = (suggestion) => {
    setQuery(suggestion.label)
    setIsOpen(false)
    onLocationSelect?.(suggestion)
  }

  return (
    <div className="relative flex flex-col gap-2">
      <div className="flex items-center gap-2 rounded-2xl border border-slate-300/70 bg-white/70 px-3 py-2.5 shadow-lg backdrop-blur-xl transition duration-300 focus-within:border-sky-400/70 dark:border-white/15 dark:bg-slate-900/60">
        <span className="select-none text-slate-500 dark:text-slate-400">⌕</span>
        <input
          value={query}
          onChange={(e) => {
            const nextValue = e.target.value
            setQuery(nextValue)
            if (!nextValue.trim() || nextValue.trim().length < 2) {
              setSuggestions([])
              setLoading(false)
              setError(null)
            }
            setIsOpen(true)
          }}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true)
          }}
          placeholder="Search city or place…"
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none dark:text-white"
          aria-label="Search location"
        />
        <button
          type="button"
          className="min-h-9 rounded-xl bg-sky-500/90 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80"
          onClick={() => setIsOpen((previousState) => !previousState)}
        >
          {loading ? '...' : 'Search'}
        </button>
      </div>

      {isOpen && suggestions.length > 0 ? (
        <div className="absolute top-[calc(100%+0.5rem)] z-30 max-h-64 w-full overflow-auto rounded-2xl border border-slate-300/70 bg-white/90 p-1 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/95">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.id}
              type="button"
              onClick={() => handleSelectSuggestion(suggestion)}
              className="w-full rounded-xl px-3 py-2 text-left transition hover:bg-slate-100 focus:bg-slate-100 focus:outline-none dark:hover:bg-white/10 dark:focus:bg-white/10"
            >
              <div className="text-sm font-medium text-slate-900 dark:text-white">{suggestion.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {[suggestion.region, suggestion.country].filter(Boolean).join(', ')}
              </div>
            </button>
          ))}
        </div>
      ) : null}

      <div
        className={`text-xs ${error ? 'text-rose-300' : 'text-slate-500'}`}
      >
        {helperText}
      </div>
    </div>
  )
}

