import React, { useEffect, useMemo, useState } from 'react'

export default function SearchBar({ defaultValues, onSearch, sort, onChangeSort }) {
  const [localQuery, setLocalQuery] = useState(defaultValues?.query ?? '')
  const [localAuthor, setLocalAuthor] = useState(defaultValues?.author ?? '')
  const [localSubject, setLocalSubject] = useState(defaultValues?.subject ?? '')

  useEffect(() => {
    setLocalQuery(defaultValues?.query ?? '')
    setLocalAuthor(defaultValues?.author ?? '')
    setLocalSubject(defaultValues?.subject ?? '')
  }, [defaultValues])

  function submit(e) {
    e.preventDefault()
    onSearch?.({ query: localQuery.trim(), author: localAuthor.trim(), subject: localSubject.trim() })
  }

  return (
    <form className="search" onSubmit={submit}>
      <div className="row">
        <input
          aria-label="Search by title"
          type="text"
          placeholder="Search by title (e.g., Dune)"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
        />
        <input
          aria-label="Filter by author"
          type="text"
          placeholder="Author (optional)"
          value={localAuthor}
          onChange={(e) => setLocalAuthor(e.target.value)}
        />
        <input
          aria-label="Filter by subject"
          type="text"
          placeholder="Subject (optional)"
          value={localSubject}
          onChange={(e) => setLocalSubject(e.target.value)}
        />
      </div>
      <div className="row">
        <div className="select">
          <label htmlFor="sort">Sort</label>
          <select id="sort" value={sort} onChange={(e) => onChangeSort?.(e.target.value)}>
            <option value="relevance">Relevance</option>
            <option value="year-desc">Year desc</option>
            <option value="year-asc">Year asc</option>
          </select>
        </div>
        <button type="submit">Search</button>
      </div>
    </form>
  )
}


