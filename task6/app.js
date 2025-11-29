const Book = require('./models/Book');
const Member = require('./models/Member');
const libraryService = require('./services/libraryService');

const book1 = new Book('The Hobbit', 'J.R.R. Tolkien', 1937);
const book2 = new Book('Clean Code', 'Robert C. Martin', 2008);

libraryService.addBook(book1);
libraryService.addBook(book2);

const member1 = new Member('Alice', 'M001');
const member2 = new Member('Bob', 'M002');

libraryService.addMember(member1);
libraryService.addMember(member2);

libraryService.borrow('The Hobbit', 'M001');
libraryService.borrow('Clean Code', 'M002');

libraryService.return('The Hobbit', 'M001');

console.log('Book1 isBorrowed:', book1.isBorrowed);
console.log('Member1 borrowedBooks:', member1.borrowedBooks.map(b => b.title));
