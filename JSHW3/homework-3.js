const books = [
    {title: 'Мастер и Маргарита', author: 'Булгаков',
         year: 1967, pages: 480, isRead: false},
    { title: 'Преступление и наказание', author: 'Достоевский',
         year: 1866, pages: 672, isRead: true },
    { title: '1984', author: 'Оруэлл',
         year: 1949, pages: 320, isRead: true },
    { title: 'Маленький принц', author: 'Сент-Экзюпери',
         year: 1943, pages: 96, isRead: false },
    { title: 'Три товарища', author: 'Ремарк',
         year: 1936, pages: 384, isRead: true },
];

function addBook(books, title, author, year, pages) {
    if (typeof title !== 'string' || typeof author !== 'string' || typeof year !== 'number' || typeof pages !== 'number') {
        return null;
    }
    if (!title.trim() || !author.trim() || !year || !pages || year <= 0 || pages <= 0) {
        return null;
    }
    const book = { title: title.trim(), author: author.trim(), year, pages, isRead: false};
    books.push(book);
    return book;
}

function printBook(book) {
    if (!book) {
        return;
    }
    console.log(`«${book.title} — ${book.author}, ${book.year}»`);
}

function printBooks(books) {
    for (let i = 0; i < books.length; i++) {
        console.log(`${i + 1}. «${books[i].title} — ${books[i].author}, ${books[i].year}»`);
    }
}

function countRead (books) {
    let count = 0;
    for (const book of books) {
        if (book.isRead) count++;
    }
    return count;
}

function findBooks(books, query) {
    if (typeof query !== 'string') {
        return [];
    }
    query = query.trim().toLowerCase();
    if (query === '') {
        return [];
    }
    const foundBooks = [];
    for (const book of books) {
        if (book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)) {
            foundBooks.push(book);
        }
    }
    return foundBooks;
}

function oldestBook(books) {
    if (books.length === 0) {
        return null;
    }
    let oldest = books[0];
    for (let i = 1; i < books.length; i++) {
        if (books[i].year < oldest.year) {
            oldest = books[i];
        }
    }
    return oldest;
}

function averagePages(books) {
    if (books.length === 0) {
        return 0;
    }
    let totalPages = 0;
    for (const book of books) {
        totalPages += book.pages;
    }
    return Math.round(totalPages / books.length);
}

function markRead(books, title) {
    if (typeof title !== 'string') {
        return false;
    }
    title = title.trim().toLowerCase();
    for (const book of books) {
        if (book.title.toLowerCase() === title) {
            book.isRead = true;
            return true;
        }
    }
    return false;
}

function borrowBook(book) {
    if (!book) {
        return false;
    }
    if (book.dueDate) {
        return false; 
    }
    const borrowDate = new Date();
    borrowDate.setDate(borrowDate.getDate() + 14);
    borrowDate.setHours(23, 59, 59, 999);
    book.dueDate = borrowDate;
    return true;
}

function isOverdue(book) {
    if (!book || !book.dueDate) {
        return false;
    }
    const today = new Date();
    return today > book.dueDate;
}

function bookOfTheDay(books) {
    if (books.length === 0) {
        return null;
    }
    const randomIndex = Math.floor(Math.random() * books.length);
    const book = books[randomIndex];
    setTimeout(() => {
        console.log('\n--- Книга дня ---');
        printBook(book);
    }, 3000);
    return book;
}

console.log('--- Начальный список книг ---');
printBooks(books);
console.log('Прочитано книг:', countRead(books));

addBook(books, 'Собачье сердце', 'Булгаков', 1925, 160);
console.log('\n--- После добавления книги ---');
printBooks(books);

console.log('\n--- Поиск по запросу "булгаков" ---');
printBooks(findBooks(books, 'булгаков'));

console.log('\n--- Самая старая книга ---');
printBook(oldestBook(books));
console.log('Среднее количество страниц:', averagePages(books));

console.log('\nОтметили "Маленький принц" как прочитанную:', markRead(books, 'Маленький принц'));
console.log('Теперь прочитано книг:', countRead(books));

console.log('\n--- Выдача книги и проверка срока ---');
borrowBook(books[0]);
console.log(`Книга "${books[0].title}" взята до: ${books[0].dueDate.toLocaleDateString()}`);
console.log('Просрочена ли книга?', isOverdue(books[0]) ? 'Да' : 'Нет');

books[0].dueDate.setDate(books[0].dueDate.getDate() - 15);
console.log(`Сдвинули дату возврата книги "${books[0].title}" на 15 дней назад. Новая дата возврата: ${books[0].dueDate.toLocaleDateString()}`);
console.log('Просрочена после сдвига даты в прошлое?', isOverdue(books[0]) ? 'Да' : 'Нет');

console.log('--- Запуск напоминания ---');
bookOfTheDay(books);