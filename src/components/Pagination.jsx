import React from 'react'

export default function Pagination({ page, totalPages, onPageChange, disabled }) {
  const prev = () => onPageChange?.(Math.max(1, page - 1))
  const next = () => onPageChange?.(Math.min(totalPages, page + 1))
  const isFirst = page <= 1
  const isLast = page >= totalPages

  return (
    <nav className="pagination" aria-label="Pagination">
      <button onClick={prev} disabled={disabled || isFirst}>&larr; Prev</button>
      <span className="page-info">Page {page} / {totalPages}</span>
      <button onClick={next} disabled={disabled || isLast}>Next &rarr;</button>
    </nav>
  )
}


