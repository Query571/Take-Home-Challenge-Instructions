import { useEffect, useMemo, useRef, useState } from 'react'

const API = 'https://openlibrary.org/search.json'

export default function useOpenLibrarySearch({ title, author, subject, page = 1, limit = 20 }) {
  const [docs, setDocs] = useState([])
  const [numFound, setNumFound] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const abortRef = useRef(null)

  useEffect(() => {
    const hasAnyQuery = Boolean((title && title.trim()) || (author && author.trim()) || (subject && subject.trim()))
    if (!hasAnyQuery) {
      setDocs([])
      setNumFound(0)
      setLoading(false)
      setError('')
      if (abortRef.current) {
        abortRef.current.abort()
      }
      return
    }
    const params = new URLSearchParams()
    if (title) params.set('title', title)
    if (author) params.set('author', author)
    if (subject) params.set('subject', subject)
    params.set('page', String(page))
    params.set('limit', String(limit))

    const url = `${API}?${params.toString()}`

    if (abortRef.current) {
      abortRef.current.abort()
    }
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    setError('')

    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return await res.json()
      })
      .then((data) => {
        setDocs(Array.isArray(data.docs) ? data.docs : [])
        setNumFound(Number(data.numFound) || 0)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError('Failed to fetch results. Please try again.')
        setDocs([])
        setNumFound(0)
      })
      .finally(() => {
        setLoading(false)
      })

    return () => controller.abort()
  }, [title, author, subject, page, limit])

  return { docs, numFound, loading, error }
}


