# Chapter Vault Bookshelf

A responsive, editorial-style personal book library web app built with HTML, CSS, and JavaScript.

## Project Overview

This project is a small static web app for managing a personal book collection.
It includes search, genre filtering, borrowing history, and a rich visual design inspired by modern publishing and children's book aesthetics.

## What It Includes

- Local book library UI with card-based layout
- Search input for books, authors, genres, and descriptions
- Genre filter buttons and dropdown category select
- Borrow/Return button for each book
- Borrowing history log that updates in real time
- Local image assets served from the `images/` folder
- Decorative abstract artwork and hand-drawn accents
- Responsive layout for desktop and smaller screens

## Key Features

### 1. Book Search
Users can search the library using the main search field.
The app searches book titles, authors, genres, and summaries.

### 2. Genre Filtering
Genre buttons and a category dropdown let users narrow the library by topic.
Filtering is handled in JavaScript for fast interactive updates.

### 3. Borrowing / Returning
Each card has a borrow or return button that toggles the book status.
Borrowing actions are recorded in the history table.

### 4. Borrowing History
A history section tracks borrow/return events.
History is saved locally in the browser using `localStorage`.

### 5. Local Images
All images are loaded from the local `images/` folder.
This ensures the app works offline and is self-contained.

## Project Structure

- `index.html` — main page markup and layout
- `styles.css` — visual styling, typography, spacing, and decorative art
- `scripts.js` — app logic, search/filter behavior, state management, history persistence
- `images/` — local book cover and hero image assets

## How to Run

1. Open `index.html` in your browser.
2. If you want a local server, use any static server tool or VS Code Live Server.
3. The app will automatically load the sample books and images.

## Technical Notes

- The app uses plain vanilla JavaScript, no build tools or frameworks.
- State is stored in `localStorage` under `personalBookLibrary` and `personalBookHistory`.
- Default books are defined in `scripts.js` and merged with saved data on load.
- The book cards use local images with paths like `images/image (2).jpg`.

## Styling and Design

The visual design is intentionally:

- Soft and editorial
- Warm with pastel accents
- Spacious and minimal
- Playful with abstract blobs and line art
- Elegant with serif headings and clean sans-serif body copy

## Customization Ideas

- Add a real author detail page
- Add category sections like `New Releases`, `Top Picks`, or `Kids`
- Enable persistent tags for favorites or reading progress
- Add a modal or form validation for new book entries
- Add animations for book cards and borrow actions

## Future Enhancements

- Add a proper dashboard with `Authors`, `Genres`, and `Lists` sections
- Add local JSON export/import for library data
- Improve mobile responsiveness and nav layout
- Add real cover thumbnails and more descriptive book metadata

## Notes

This app is built as a static demo and is perfect for portfolio presentation.
It demonstrates UI design, interactive JavaScript, and a polished editorial aesthetic.

---
## Technologies Used

- HTML5
- CSS3
- JavaScript
- LocalStorage API

---

## Internship Information

This project was developed as part of the Hex Softwares Web Development Internship Program.

---

## Harvard References

1. Andrews, V. (n.d.) *Open book with heart-shaped pages in focus* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/open-book-with-heart-shaped-pages-in-focus-34260873/ (Accessed: 14 May 2026).

2. Hazelwood, S. (n.d.) *Closed-up photo of open book on red surface* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/closed-up-photo-of-open-book-on-red-surface-1988270/ (Accessed: 14 May 2026).

3. Ivantsov, V. (n.d.) *Vintage hardcover book on dark background* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/vintage-hardcover-book-on-dark-background-36134864/ (Accessed: 14 May 2026).

4. Céline. (n.d.) *Vintage paperback books in cardboard box* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/vintage-paperback-books-in-cardboard-box-35285385/ (Accessed: 14 May 2026).

5. Ergül, E. (n.d.) *Open book amidst autumn leaves in forest setting* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/open-book-amidst-autumn-leaves-in-forest-setting-31566137/ (Accessed: 14 May 2026).

6. Schwark, A. (n.d.) *Close-up shot of open books* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/close-up-shot-of-open-books-6387592/ (Accessed: 14 May 2026).

7. Melo, K. (n.d.) *Livro* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/livro-15591238/ (Accessed: 14 May 2026).

8. Fearing, C. (n.d.) *Close-up of vintage books* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/close-up-of-vintage-books-17314154/ (Accessed: 14 May 2026).

9. Kamimura, G. (n.d.) *Antique book in cozy library setting* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/antique-book-in-cozy-library-setting-37186776/ (Accessed: 14 May 2026).

10. Korkmaz, E. (n.d.) *Vintage books collection on wooden table* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/vintage-books-collection-on-wooden-table-35930243/ (Accessed: 14 May 2026).

11. cottonbro studio. (n.d.) *Person holding white paper document* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/person-holding-white-paper-document-5095932/ (Accessed: 14 May 2026).

12. B, M. (n.d.) *A bunch of open books in rows* [Photograph]. Pexels. Available at: https://www.pexels.com/photo/a-bunch-of-open-books-in-rows-9247606/ (Accessed: 14 May 2026).

---

## Author

Khanyisa Shikwambana
<img width="1763" height="3600" alt="image" src="https://github.com/user-attachments/assets/aa2da419-50cf-44ad-a5ba-69318a07c318" />

