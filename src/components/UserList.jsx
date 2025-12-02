import React, { useState, useEffect } from 'react';

function UserList() {
  // Step 1: Create state variables
  const [users, setUsers] = useState([]);       // store fetched users
  const [loading, setLoading] = useState(true); // show loading message
  const [error, setError] = useState(null);     // handle errors

  // Step 2: Fetch data when component loads
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);       // save data in state
        setLoading(false);    // stop loading
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // empty array → run once when component mounts

  // Step 3: Conditional rendering
  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  // Step 4: Display the data
  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;