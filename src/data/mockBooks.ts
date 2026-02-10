import type { Book } from '../components/book-list/types'

export const mockBooks: Book[] = [
  {
    id: '1',
    title: 'Star Wars: A New Hope',
    description:
      'The story of Luke Skywalker and the fight against the Death Star.',
    imageUrl: 'https://placehold.co/120x180/1a1a2e/eee?text=A+NEW+HOPE',
  },
  {
    id: '2',
    title: 'Star Wars: The Force Awakens',
    description:
      'The Force connects all living things and gives Jedi their power.',
    imageUrl: 'https://placehold.co/120x180/16213e/eee?text=Jedi',
  },
  {
    id: '3',
    title: 'No Description',
    imageUrl: 'https://placehold.co/120x180/0f3460/eee?text=No+Desc',
  },
  {
    id: '4',
    title: 'Broken Image Test',
    description: 'This one has a bad image URL on purpose.',
    imageUrl: 'www.invalid-url.com/image.jpg',
    },
]