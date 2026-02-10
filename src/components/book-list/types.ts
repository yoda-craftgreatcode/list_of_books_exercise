export interface Book {
  id: string,
  title: string,
  description?: string,
  imageUrl?: string
}

export interface BookItemProps {
  id: string,
  title: string,
  description?: string,
  imageUrl?: string,
  isDescriptionVisible: boolean,
  onToggleDescription: () => void
}

export const PLACEHOLDER_IMAGE_URL =
  'https://placehold.co/120x180?text=No+Cover'