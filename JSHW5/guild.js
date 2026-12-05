// Домашнее задание 6. Книжная полка
const books = [
  { title: 'Хоббит', author: 'Толкин' },
  { title: 'Маленький принц', author: 'Сент-Экзюпери' },
  { title: 'Алиса в Стране чудес', author: 'Кэрролл' }
];
console.log('Старт! Файл подключён');
// DOM-код пишите здесь. Условия — в слайдах ДЗ.

const title = document.querySelector('#library-title');
title.textContent = 'Моя библиотека';

const description = document.querySelector('#library-description');
description.textContent = 'Книги для следующего приключения';

const link = document.querySelector('#library-link');
link.textContent = 'Посмотреть книги';
link.href = '#books';

title.classList.add('ready');

function renderBooks(list) {
  const booksSection = document.querySelector('#books');
  booksSection.replaceChildren();
  for (let i = 0; i < list.length; i++) {
    const book = list[i];
    
    const article = document.createElement('article');
    const title = document.createElement('h3');
    const author = document.createElement('p');
    
    article.classList.add('hero-card');
    title.textContent = book.title;
    author.textContent = book.author;
    
    article.append(title);
    article.append(author);
    booksSection.append(article);
  }

  const placeholder = document.querySelector('#book-placeholder');
  if (placeholder) {
    placeholder.remove();
  }

  const count = document.querySelector('#book-count');
  count.textContent = booksSection.children.length;
}

renderBooks(books);