import React, { useState } from 'react';

const LibraryDashboard = ({ onAddUser, onAddBook }) => {
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('Student');
  const [bookTitle, setBookTitle] = useState('');

  const handleUserSubmit = (e) => {
    e.preventDefault();
    if (!userName) return;
    onAddUser(userName, userRole);
    setUserName('');
  };

  const handleBookSubmit = (e) => {
    e.preventDefault();
    if (!bookTitle) return;
    onAddBook(bookTitle, "Unknown Author", Math.random().toString(36).substr(2, 9));
    setBookTitle('');
  };

  return (
    <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
      {/* Add User Form */}
      <form onSubmit={handleUserSubmit} style={{ border: '1px solid black', padding: '15px' }}>
        <h4>Register Member</h4>
        <input 
          value={userName} 
          onChange={(e) => setUserName(e.target.value)} 
          placeholder="Name" 
        />
        <select value={userRole} onChange={(e) => setUserRole(e.target.value)}>
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
        </select>
        <button type="submit">Add User</button>
      </form>

      {/* Add Book Form */}
      <form onSubmit={handleBookSubmit} style={{ border: '1px solid black', padding: '15px' }}>
        <h4>Catalog New Book</h4>
        <input 
          value={bookTitle} 
          onChange={(e) => setBookTitle(e.target.value)} 
          placeholder="Book Title" 
        />
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
};

export default LibraryDashboard;