import React from 'react';

const BookList = ({ books, onBorrow }) => {
  return (
    <div className="card">
      <h3>Book Collection</h3>
      <div style={{ display: 'grid', gap: '10px' }}>
        {books.map(book => (
          <div key={book.isbn} style={{
            padding: '10px',
            border: '1px solid #ccc',
            backgroundColor: book.isBorrowed ? '#f9f9f9' : '#fff',
            opacity: book.isBorrowed ? 0.6 : 1
          }}>
            <strong>{book.title}</strong> by {book.author}
            <p>Status: {book.isBorrowed ? "🔴 Borrowed" : "🟢 Available"}</p>
            
            {!book.isBorrowed && (
              <button onClick={() => onBorrow(book.isbn)}>Borrow Book</button>
            )}
            
            {/* Simulation of the Notification/Observer flag */}
            {book.isOverdue && <span style={{ color: 'red', fontWeight: 'bold' }}> [OVERDUE]</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;