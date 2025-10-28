import React, { useMemo, useState } from 'react'
import SearchBar from './components/SearchBar.jsx'
import Pagination from './components/Pagination.jsx'
import BookCard from './components/BookCard.jsx'
import useOpenLibrarySearch from './hooks/useOpenLibrarySearch.js'

const PAGE_SIZE = 20

export default function App() {
  const [query, setQuery] = useState('')
  const [author, setAuthor] = useState('')
  const [subject, setSubject] = useState('')
  const [sort, setSort] = useState('relevance') // 'relevance' | 'year-desc' | 'year-asc'
  const [page, setPage] = useState(1)
  const pageSize = PAGE_SIZE

  const { docs, numFound, loading, error } = useOpenLibrarySearch({
    title: query,
    author,
    subject,
    page,
    limit: pageSize,
  })

  const sortedDocs = useMemo(() => {
    if (!docs) return []
    if (sort === 'relevance') return docs
    const copy = [...docs]
    copy.sort((a, b) => {
      const ay = a.first_publish_year ?? -Infinity
      const by = b.first_publish_year ?? -Infinity
      if (sort === 'year-desc') return (by) - (ay)
      return (ay) - (by)
    })
    return copy
  }, [docs, sort])

  const totalPages = Math.max(1, Math.ceil((numFound ?? 0) / pageSize))

  function handleSearch(params) {
    setQuery(params.query ?? '')
    setAuthor(params.author ?? '')
    setSubject(params.subject ?? '')
    setPage(1)
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Book Finder</h1>
        <p className="subtitle">Search Open Library by title, author, and subject.</p>
      </header>

      <SearchBar
        defaultValues={{ query, author, subject }}
        onSearch={handleSearch}
        sort={sort}
        onChangeSort={setSort}
      />

      {loading && <div className="info" role="status" aria-live="polite">Loading…</div>}
      {error && <div className="error" role="alert">{error}</div>}

      {!loading && !error && sortedDocs.length === 0 && (
        <div className="info" role="status" aria-live="polite">No results. Try different keywords.</div>
      )}

      <main className="grid">
        {sortedDocs.map((doc) => (
          <BookCard key={`${doc.key}`} doc={doc} />
        ))}
      </main>

      {!loading && !error && numFound > 0 && (
        <div className="info" role="status" aria-live="polite">Found {numFound.toLocaleString()} results</div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        disabled={loading}
      />

      <footer className="footer">
        <a href="https://openlibrary.org/developers/api" target="_blank" rel="noreferrer">Open Library API</a>
      </footer>
    </div>
  )
}


