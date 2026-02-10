import type { Book } from '../components/book-list/types'

export function nextId(): string {
  return `book-${Date.now()}`
}

export function formatTimeHhMmSs(): string {
  const now = new Date()
  const h = now.getHours().toString().padStart(2, '0')
  const m = now.getMinutes().toString().padStart(2, '0')
  const s = now.getSeconds().toString().padStart(2, '0')
  return `${h}-${m}-${s}`
}

export function createNewBook(p0: number): Book {
  const timeStr = formatTimeHhMmSs()
  return {
    id: nextId(),
    title: `Book ${timeStr}`,
    description: 'Description for the new book.',
    imageUrl: `https://placehold.co/120x180/533483/eee?text=${encodeURIComponent(timeStr)}`,
  }
}