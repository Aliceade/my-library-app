export default class Book {
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isBorrowed = false;
    this.isOverdue = false; // Flag for simulated notifications
  }
}