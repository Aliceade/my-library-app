import React, { useState } from 'react';
import LibrarySystem from './models/LibrarySystem';
import { UserFactory } from './models/UserFactory';
import Book from './models/Book';

// Import the components we created
import LibraryDashboard from './components/LibraryDashboard';
import UserList from './components/UserList';
import BookList from './components/BookList';

// Initialize the Singleton instance
const library = new LibrarySystem();

function App() {
  const [refresh, setRefresh] = useState(0);

  // Helper to force React to re-render when the Singleton data changes
  const triggerUpdate = () => setRefresh(prev => prev + 1);

  // LOGIC HANDLERS
  const addNewUser = (type) => {
    const name = prompt(`Enter ${type} Name:`);
    if (name) {
      const user = UserFactory.createUser(type, Date.now(), name);
      library.addUser(user);
      triggerUpdate();
    }
  };

  const addNewBook = () => {
    const title = prompt("Book Title:");
    const isbn = prompt("ISBN:");
    if (title && isbn) {
      library.addBook(new Book(title, "Unknown", isbn));
      triggerUpdate();
    }
  };

  const handleBorrow = (userId, isbn) => {
    const success = library.borrowBook(userId, isbn);
    if (success) triggerUpdate();
    else alert("Borrowing failed. Book might be unavailable.");
  };

  const toggleOverdue = (isbn) => {
    const book = library.books.find(b => b.isbn === isbn);
    if (book) {
      book.isOverdue = !book.isOverdue;
      triggerUpdate();
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Smart Library Management System</h1>
      <p style={{ color: '#666' }}>Object-Oriented Design Implementation</p>

      {/* 1. Dashboard Component: Handles the Actions */}
      <div style={{ background: '#f4f4f4', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3>Actions</h3>
        <button onClick={() => addNewUser('Student')}>Add Student</button>
        <button onClick={() => addNewUser('Teacher')}>Add Teacher</button>
        <button onClick={addNewBook} style={{ marginLeft: '10px' }}>Add Book</button>
        <button 
          onClick={() => {
            if(library.notifyOverdue) library.notifyOverdue(); 
            triggerUpdate();
          }} 
          style={{ background: 'orange', marginLeft: '10px' }}
        >
          Run Overdue Check (Observer Pattern)
        </button>
      </div>

      <hr />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        {/* 2. UserList Component: Displays users and their borrowing dropdowns */}
        <section>
          <h3>Users & Borrowing</h3>
          {library.users.length === 0 ? <p>No users yet.</p> : (
            library.users.map(u => (
              <div key={u.id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px', borderRadius: '5px' }}>
                <strong>{u.name} ({u.role || u.constructor.name})</strong>
                <p style={{ fontSize: '0.9em' }}>
                  Books: {u.borrowedBooks.map(b => b.title).join(', ') || 'None'}
                </p>
                
                <select 
                  onChange={(e) => {
                    if(e.target.value) handleBorrow(u.id, e.target.value);
                    e.target.value = ""; // Reset select
                  }}
                  style={{ width: '100%' }}
                >
                  <option value="">Select Book to Borrow</option>
                  {library.books
                    .filter(b => !b.isBorrowed)
                    .map(b => (
                      <option key={b.isbn} value={b.isbn}>{b.title}</option>
                    ))
                  }
                </select>
              </div>
            ))
          )}
        </section>

        {/* 3. BookList Component: Displays the inventory */}
        <section>
          <h3>Book Inventory</h3>
          {library.books.length === 0 ? <p>No books in library.</p> : (
            library.books.map(b => (
              <div key={b.isbn} style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                <span style={{ textDecoration: b.isBorrowed ? 'line-through' : 'none' }}>
                  {b.title} <small>({b.isbn})</small>
                </span>
                
                {b.isBorrowed ? 
                  <span style={{ color: 'blue', marginLeft: '10px' }}>[Borrowed]</span> : 
                  <span style={{ color: 'green', marginLeft: '10px' }}>[Available]</span>
                }
                
                {b.isOverdue && <b style={{ color: 'red', marginLeft: '10px' }}> [OVERDUE]</b>}
                
                <div style={{ marginTop: '5px' }}>
                  <button onClick={() => toggleOverdue(b.isbn)} style={{ fontSize: '0.7em' }}>
                    Toggle Overdue Flag
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  );
}

export default App;