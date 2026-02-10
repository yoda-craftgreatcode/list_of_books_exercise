import { useState, useCallback } from 'react'
import type { BookItemProps } from './types'
import { PLACEHOLDER_IMAGE_URL } from './types'
import './book-list.css'
import React from 'react'

export function BookItem({
  id: bookId,
  title,
  description,
  imageUrl,
  isDescriptionVisible,
  onToggleDescription,
}: BookItemProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = imageUrl && !imageError;
  const hasDescription = Boolean(description?.trim());


  return (
    <li className="book-item">
      <div className="book-item__content">
        {showImage ? (
          <img
            src={imageUrl}
            alt={`Cover for ${title}`}
            className="book-item__image"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="book-item__image-placeholder" aria-hidden="true">
            <img
              src={PLACEHOLDER_IMAGE_URL}
              alt=""
              className="book-item__image"
            />
            <span className="book-item__placeholder-text">No cover</span>
          </div>
        )}
        <div className="book-item__text">
          <h2 className="book-item__title">{title}</h2>
          {hasDescription && (
            <button
              type="button"
              className="book-item__toggle"
              onClick={onToggleDescription}
              aria-expanded={isDescriptionVisible}
              aria-controls={bookId}
            >
              {isDescriptionVisible ? 'Hide description' : 'Show description'}
            </button>
          )}
          {!hasDescription && (
            <p className="book-item__no-desc">No description available.</p>
          )}
          {hasDescription && isDescriptionVisible && (
            <p id={bookId} className="book-item__description">
              {description}
            </p>
          )}
        </div>
      </div>
    </li>
  )
}