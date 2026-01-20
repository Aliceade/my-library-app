import React from 'react';

const UserList = ({ users }) => {
  return (
    <div className="card">
      <h3>Library Members</h3>
      {users.length === 0 ? <p>No users registered.</p> : (
        <ul>
          {users.map(user => (
            <li key={user.id} style={{ marginBottom: '10px', borderBottom: '1px solid #eee' }}>
              <strong>{user.name}</strong> — {user.role} 
              <br />
              <small>Borrowed: {user.borrowedBooks.length} / {user.borrowLimit} limit</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;