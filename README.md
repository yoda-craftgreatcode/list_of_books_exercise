# Book List

## Scenario & Requirements

**Create a reusable React component that displays a list of books.** Each item should have:

- **Title** – Displayed prominently.
- **Description** – Shown below the title.
- **Optional image** – Alongside title and description (placeholder when missing).
- **Toggle** – Show/hide the description.
- **New item button** – On click adds a new book and the list updates automatically.

No persisted storage; use a pre-populated mocked data model in memory. The solution should be runnable so the component can be seen in action.

**Functional requirements:**

- **Reusability** – Component accepts title, description, and image URL as props; handles missing description or image URL.
- **State** – React state manages description visibility.
- **JSX & styling** – JSX for rendering; basic CSS (inline or stylesheet); avoid overly complex styling.
- **Error handling** – Graceful handling of errors (e.g. invalid image URL) with a simple placeholder.
- **Testing** – At least one test (e.g. Jest or React Testing Library) covering one aspect of the component.

**Non-functional:**

- Structure code with modern, production-ready practices.
- Consider accessibility standards (WCAG).

---

## How it works

- **BookList** – Holds `books` and `visibleIds`; renders list + “Add new book” button; add/toggle handlers update state.
- **BookItem** – Props: id, title, description?, imageUrl?, isDescriptionVisible, onToggleDescription; shows title, image or placeholder, toggle, and description when visible; uses stable id for accessibility.
- **Data** – Mock data in `src/data/mockBooks.ts`; new books from `src/utils/book-list.ts`; no persistence.
- **Tech** – React state, TypeScript types, basic CSS, semantic HTML and ARIA (e.g. aria-expanded, aria-controls) for WCAG.