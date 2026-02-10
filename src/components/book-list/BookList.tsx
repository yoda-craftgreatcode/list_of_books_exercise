import { useState, useCallback } from 'react'
import type { Book } from './types'
import { BookItem } from './BookItem'
import { mockBooks } from '../../data/mockBooks'
import './book-list.css'
import React from 'react'
import { createNewBook } from '../../utils/book-list'


export function BookList() {
  const [books, setBooks] = useState<Book[]>(mockBooks)
  const [visibleIds, setVisibleIds] = useState<Set<string>>(new Set())

  const handleToggleDescription = useCallback((id: string) => {
    setVisibleIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const handleAddBook = useCallback(() => {
    setBooks((prev) => [...prev, createNewBook(prev.length + 1)])
  }, [])
  
  return (
    <section className="book-list" aria-label="Book list">
      <div className="book-list__header">
        <h1 className="book-list__title">Books</h1>
        <button
          type="button"
          className="book-list__add"
          onClick={handleAddBook}
        >
          Add new book
        </button>
      </div>
      <ul className="book-list__items" aria-label="Books">
        {books.map((book) => (
          <BookItem
            key={book.id}
            title={book.title}
            description={book.description}
            imageUrl={book.imageUrl}
            isDescriptionVisible={visibleIds.has(book.id)}
            onToggleDescription={() => handleToggleDescription(book.id)} 
            id={book.id}          
           />
        ))}
      </ul>
    </section>
  )
}