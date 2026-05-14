const bookGrid = document.getElementById('bookGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const genreFilters = document.getElementById('genreFilters');
const resultCount = document.getElementById('resultCount');
const addBookBtn = document.getElementById('addBookBtn');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const bookForm = document.getElementById('bookForm');
const historyTableBody = document.querySelector('#historyTable tbody');

const storageKey = 'personalBookLibrary';
const historyKey = 'personalBookHistory';
const fallbackCover = 'images/image (11).jpg';

const defaultBooks = [
  {
    id: '1',
    title: "Harry Potter and the Chamber of Secrets",
    author: 'J. K. Rowling',
    genre: 'Fantasy',
    summary: 'A spellbinding adventure in a magical school full of mystery and friendship.',
    borrowed: false,
    image: 'images/image (2).jpg',
  },
  {
    id: '2',
    title: 'The Subtle Art of Not Giving a F*ck',
    author: 'Mark Manson',
    genre: 'Self-help',
    summary: 'A candid guide to focusing on what truly matters and letting go of the rest.',
    borrowed: false,
    image: 'images/image (3).jpg',
  },
  {
    id: '3',
    title: 'The Girl of Ink & Stars',
    author: 'Kiran Millwood Hargrave',
    genre: 'Young Adult',
    summary: 'A brave girl sets out on a magical journey to save her island and family.',
    borrowed: true,
    image: 'images/image (4).jpg',
  },
  {
    id: '4',
    title: 'Macbeth',
    author: 'William Shakespeare',
    genre: 'Drama',
    summary: 'A tragic tale of ambition, power, and the supernatural.',
    borrowed: false,
    image: 'images/image (5).jpg',
  },
  {
    id: '5',
    title: 'The Jungle Book',
    author: 'Rudyard Kipling',
    genre: 'Adventure',
    summary: 'Classic tales of Mowgli and his friends in the wild, full of surprising lessons.',
    borrowed: false,
    image: 'images/image (6).jpg',
  },
  {
    id: '6',
    title: 'The Wolf Wilder',
    author: 'Katherine Rundell',
    genre: 'Adventure',
    summary: 'A charming story about courage, kindness, and saving wolves from danger.',
    borrowed: false,
    image: 'images/image (7).jpg',
  },
  {
    id: '7',
    title: 'Goodnight Moon',
    author: 'Margaret Wise Brown',
    genre: 'Picture Book',
    summary: 'A gentle bedtime classic with comforting rhythm and playful imagery.',
    borrowed: false,
    image: 'images/image (8).jpg',
  },
  {
    id: '8',
    title: 'Charlotte’s Web',
    author: 'E. B. White',
    genre: 'Children',
    summary: 'A beautiful friendship between a pig and a clever spider that teaches compassion.',
    borrowed: true,
    image: 'images/image (9).jpg',
  },
  {
    id: '9',
    title: 'The Phantom Tollbooth',
    author: 'Norton Juster',
    genre: 'Fantasy',
    summary: 'A whimsical journey through imagination, numbers, and wordplay.',
    borrowed: false,
    image: 'images/image (10).jpg',
  },
  {
    id: '10',
    title: 'The Very Hungry Caterpillar',
    author: 'Eric Carle',
    genre: 'Picture Book',
    summary: 'A bright, playful story about growth, counting, and transformation.',
    borrowed: false,
    image: 'images/image (11).jpg',
  },
];

let books = loadBooks();
let history = loadHistory();
let activeGenre = 'all';

function loadBooks() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) {
    localStorage.setItem(storageKey, JSON.stringify(defaultBooks));
    return defaultBooks.slice();
  }

  const parsed = JSON.parse(saved);
  const savedById = new Map(parsed.map((book) => [book.id, book]));

  const merged = defaultBooks.map((book) => {
    const savedBook = savedById.get(book.id);
    if (!savedBook) {
      return book;
    }
    return {
      ...savedBook,
      image: book.image || savedBook.image || fallbackCover,
    };
  });

  parsed.forEach((book) => {
    if (!savedById.has(book.id)) {
      merged.push({
        ...book,
        image: book.image || fallbackCover,
      });
    }
  });

  localStorage.setItem(storageKey, JSON.stringify(merged));
  return merged;
}

function saveBooks() {
  localStorage.setItem(storageKey, JSON.stringify(books));
}

function loadHistory() {
  const saved = localStorage.getItem(historyKey);
  if (saved) {
    return JSON.parse(saved);
  }

  const initialBorrowed = defaultBooks
    .filter((book) => book.borrowed)
    .map((book) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      action: 'Borrowed',
      date: new Date().toISOString(),
    }));

  if (initialBorrowed.length) {
    localStorage.setItem(historyKey, JSON.stringify(initialBorrowed));
  }

  return initialBorrowed;
}

function saveHistory() {
  localStorage.setItem(historyKey, JSON.stringify(history));
}

function getGenres() {
  const genres = new Set(books.map((book) => book.genre));
  return ['all', ...Array.from(genres).sort()];
}

function renderGenreFilters() {
  genreFilters.innerHTML = '';
  getGenres().forEach((genre) => {
    if (genre === 'all') return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'genre-chip' + (activeGenre === genre ? ' active' : '');
    button.textContent = genre;
    button.addEventListener('click', () => {
      activeGenre = activeGenre === genre ? 'all' : genre;
      updateFilters();
    });
    genreFilters.append(button);
  });
}

function renderCategorySelect() {
  categorySelect.innerHTML = '';
  getGenres().forEach((genre) => {
    const option = document.createElement('option');
    option.value = genre;
    option.textContent = genre === 'all' ? 'All categories' : genre;
    categorySelect.append(option);
  });
  categorySelect.value = activeGenre;
}

function renderBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filtered = books.filter((book) => {
    const matchesSearch = [book.title, book.author, book.genre, book.summary]
      .join(' ')
      .toLowerCase()
      .includes(searchTerm);
    const matchesGenre = activeGenre === 'all' || book.genre === activeGenre;
    return matchesSearch && matchesGenre;
  });

  resultCount.textContent = `${filtered.length} books found`;
  bookGrid.innerHTML = '';

  if (!filtered.length) {
    bookGrid.innerHTML = '<p class="empty-message">No books match your search or selected category.</p>';
    return;
  }

  filtered.forEach((book) => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
      <div class="cover-wrapper">
        <img class="cover-image" src="${book.image}" alt="${book.title} cover" />
      </div>
      <div class="book-card-content">
        <div>
          <h3>${book.title}</h3>
          <div class="meta"><span>${book.author}</span><span class="genre-badge">${book.genre}</span></div>
          <p>${book.summary}</p>
        </div>
        <div class="button-row">
          <span class="status-badge ${book.borrowed ? 'borrowed' : ''}">${book.borrowed ? 'Borrowed' : 'Available'}</span>
          <div>
            <button class="secondary-btn" data-id="${book.id}">${book.borrowed ? 'Return' : 'Borrow'}</button>
          </div>
        </div>
      </div>
    `;
    const borrowBtn = card.querySelector('button');
    borrowBtn.addEventListener('click', () => toggleBorrow(book.id));
    bookGrid.append(card);
  });
}

function renderHistory() {
  historyTableBody.innerHTML = '';
  if (!history.length) {
    historyTableBody.innerHTML = '<tr><td colspan="4">No borrowing actions yet.</td></tr>';
    return;
  }

  history.slice().reverse().forEach((entry) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${entry.title}</td>
      <td>${entry.author}</td>
      <td>${entry.action}</td>
      <td>${new Date(entry.date).toLocaleString()}</td>
    `;
    historyTableBody.append(row);
  });
}

function updateFilters() {
  renderGenreFilters();
  renderCategorySelect();
  renderBooks();
}

function toggleBorrow(bookId) {
  const book = books.find((item) => item.id === bookId);
  if (!book) return;
  book.borrowed = !book.borrowed;
  history.push({
    id: book.id,
    title: book.title,
    author: book.author,
    action: book.borrowed ? 'Borrowed' : 'Returned',
    date: new Date().toISOString(),
  });
  saveBooks();
  saveHistory();
  renderBooks();
  renderHistory();
}

function openModal() {
  modal.classList.remove('hidden');
}

function closeModalPanel() {
  modal.classList.add('hidden');
  bookForm.reset();
}

function addNewBook(event) {
  event.preventDefault();
  const title = document.getElementById('bookTitle').value.trim();
  const author = document.getElementById('bookAuthor').value.trim();
  const genre = document.getElementById('bookGenre').value.trim();
  const summary = document.getElementById('bookSummary').value.trim();

  if (!title || !author || !genre) return;
  books.push({
    id: crypto.randomUUID(),
    title,
    author,
    genre,
    summary: summary || 'A great book to add to your collection.',
    borrowed: false,
  });

  saveBooks();
  updateFilters();
  renderBooks();
  closeModalPanel();
}

searchInput.addEventListener('input', renderBooks);
categorySelect.addEventListener('change', (event) => {
  activeGenre = event.target.value;
  updateFilters();
});
addBookBtn.addEventListener('click', openModal);
closeModal.addEventListener('click', closeModalPanel);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModalPanel();
});
bookForm.addEventListener('submit', addNewBook);

updateFilters();
renderBooks();
renderHistory();
