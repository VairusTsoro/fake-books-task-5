// import { faker } from 'https://cdn.jsdelivr.net/npm/@faker-js/faker/+esm';
// const { faker } = await import('https://esm.sh/@faker-js/faker');
// import { faker } from 'https://esm.sh/@faker-js/faker';
// import { faker } from "https://esm.sh/@faker-js/faker@v9.9.0"
// import { faker } from 'https://cdn.jsdelivr.net/npm/@faker-js/faker';
// import { faker } from '@faker-js/faker';
// import { faker } from '../node_modules/@faker-js/faker/dist/locale/en';
// https://cdn.jsdelivr.net/npm/@faker-js/faker@8.3.0/dist/faker.min.js
// import { faker } from 'https://cdn.jsdelivr.net/npm/@faker-js/faker@8.3.0/dist/faker.min.js';
// import { faker } from 'https://cdnjs.cloudflare.com/ajax/libs/Faker/3.0.1/faker.min.js';
// import { faker } from 'https://cdn.jsdelivr.net/npm/@faker-js/faker@8.3.0/+esm';
// import { Faker } from 'https://cdn.jsdelivr.net/npm/@faker-js/faker@9.0.0/+esm';
// import en from 'https://cdn.jsdelivr.net/npm/@faker-js/faker@9.0.0/locale/en/+esm';
// import fr from 'https://cdn.jsdelivr.net/npm/@faker-js/faker@9.0.0/locale/fr/+esm';
// import ru from 'https://cdn.jsdelivr.net/npm/@faker-js/faker@9.0.0/locale/ru/+esm';
// import { faker } from 'https://cdn.jsdelivr.net/npm/@faker-js/faker/+esm';
// const locales = { en, fr, ru };

// https://fakerapi.it/api/v1/books?_locale=en_EN&_quantity=5

function generate_books(seed, language, like_count, review_count) {
    // const faker = new Faker({ locale: [en] });
    // const faker = new Faker({ locale: [locales[language], en] });
    faker.seed(seed);
    faker.locale = language;
    // console.log(faker.locale);
    const books = [];
    for (let i = 0; i < 10; i++) {
        books.push({
            id: books.length + i + 1,
            isbn: `${faker.string.numeric(3)}-${faker.string.numeric(1)}-${faker.string.numeric(3)}-${faker.string.numeric(5)}-${faker.string.numeric(1)}`,
            title: faker.lorem.words(faker.number.int({ min: 1, max: 5 })).replace(/\b\w/g, c => c.toUpperCase()),
            // title: faker.book.title(),
            authors: Array.from({ length: faker.number.int({ min: 1, max: 3 }) }, () => faker.person.fullName()),
            publisher: `${faker.company.name()}, ${faker.number.int({ min: 1972, max: 2024 })}`,
            like_count: faker.number.int(like_count == 0.5 ? (books[-1].like_count == 0 && i % 2 == 0 ? 1 : 0) : 0, Math.ceil(like_count)),
            reviews: Array.from({ length: review_count }, () => ({
                id: faker.string.uuid(),
                content: faker.lorem.paragraphs(faker.number.int({ min: 1, max: 2 })),
                author: faker.person.fullName(),
                rating: faker.number.int({ min: 1, max: 5 }),
            })),
            cover: `https://picsum.photos/id/${books.length + i + 1}/400/600`
        });
    }
    return books;
}

let books = generate_books(Date.now(), 'en', 10, 4);
let bookId = books.length;

function renderBooks(newBooks) {
    const table = document.getElementById('books-table');
    newBooks.forEach(book => {
        const row = document.createElement('tr');
        row.classList.add('book-row');
        row.innerHTML = `
            <td><b>${book.id}</b></td>
            <td>${book.isbn}</td>
            <td>${book.title}</td>
            <td>${book.authors.join(', ')}</td>
            <td>${book.publisher}</td>
        `;
        row.addEventListener('click', function () {
            const next = row.nextSibling;
            if (next && next.classList && next.classList.contains('details-row')) {
                next.remove();
            } else {
                document.querySelectorAll('.details-row').forEach(r => r.remove());
                const detailsRow = document.createElement('tr');
                detailsRow.classList.add('details-row');
                detailsRow.innerHTML = `
                    <td colspan="5">
                        <img src="${book.cover}" alt="Cover of ${book.title}" class="book-cover" />
                        <strong>Reviews:</strong>
                        <ul>
                            ${book.reviews.map(r => `
                                <li>
                                    <b>${r.author}</b> (${r.rating}/5):<br>
                                    <i>${r.content}</i>
                                </li>
                            `).join('')}
                        </ul>
                    </td>
                `;
                row.parentNode.insertBefore(detailsRow, row.nextSibling);
            }
        });
        table.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderBooks(books);
});

document.getElementById('table-container').addEventListener('scroll', function () {
    const container = this;
    if (container.scrollTop + container.clientHeight >= container.scrollHeight - 10) {
        const newBook = generate_books(Date.now(), 'en', 10, 4)[0];
        newBook.id = bookId++;
        renderBooks([newBook]);
    }
});