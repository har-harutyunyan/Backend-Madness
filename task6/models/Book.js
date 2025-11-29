class Book {
    constructor(title, author, year) {
      this.title = title;
      this.author = author;
      this.year = year;
      this.isBorrowed = false;
    }
  
    borrow() {
      if (this.isBorrowed) {
        console.log(`"${this.title}" is already borrowed.`);
        return false;
      }
      this.isBorrowed = true;
      console.log(`You borrowed "${this.title}".`);
      return true;
    }
  
    returnBook() {
      if (!this.isBorrowed) {
        console.log(`"${this.title}" was not borrowed.`);
        return false;
      }
      this.isBorrowed = false;
      console.log(`You returned "${this.title}".`);
      return true;
    }
  }
  
module.exports = Book;
  