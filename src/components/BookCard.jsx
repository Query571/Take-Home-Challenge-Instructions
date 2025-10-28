import React from 'react'

function coverUrl(doc) {
  const coverId = doc.cover_i
  if (!coverId) return 'https://covers.openlibrary.org/b/id/0-M.jpg'
  return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
}

export default function BookCard({ doc }) {
  const authors = doc.author_name?.join(', ') ?? 'Unknown author'
  const year = doc.first_publish_year ?? '—'
  const subjects = doc.subject?.slice(0, 5).join(', ')

  return (
    <article className="card">
      <img src={coverUrl(doc)} alt={doc.title} loading="lazy" />
      <div className="card-body">
        <h3 className="title">{doc.title}</h3>
        <div className="meta">{authors} • {year}</div>
        {subjects && <div className="subjects">{subjects}</div>}
        <a className="cta" href={`https://openlibrary.org${doc.key}`} target="_blank" rel="noopener noreferrer">View on Open Library</a>
      </div>
    </article>
  )
}


