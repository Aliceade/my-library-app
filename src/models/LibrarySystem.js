export default class LibrarySystem {
  constructor() {
    if (LibrarySystem.instance) return LibrarySystem.instance;
    
    this.books = [];
    this.users = []; // These act as "Observers"
    LibrarySystem.instance = this;
  }

  addBook(book) {
    this.books.push(book);
  }

  addUser(user) {
    this.users.push(user);
  }

  // Observer Pattern: Notify users of overdue books
  notifyOverdue() {
    this.users.forEach(user => {
      const overdue = user.borrowedBooks.some(book => book.isOverdue);
      if (overdue) {
        user.update("You have an overdue book! Please return it immediately.");
      }
    });
  }

  borrowBook(userId, isbn) {
    const user = this.users.find(u => u.id === userId);
    const book = this.books.find(b => b.isbn === isbn && !b.isBorrowed);

    if (user && book) {
      book.isBorrowed = true;
      user.borrowedBooks.push(book);
      return true;
    }
    return false;
  }
}