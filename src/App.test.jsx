import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
screen.getByRole('heading', { name: /books/i });
screen.getByRole('button', { name: /add new book/i });
});
