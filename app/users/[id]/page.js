'use client'; 

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function UserDetails() {
  const { id } = useParams(); 
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!id) return; 
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setName(data.name);
        setEmail(data.email);
      });
  }, [id]);

  if (!user) return <p>Loading...</p>;

  const handleUpdate = () => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    })
      .then(res => res.json())
      .then(updated => {
        setUser(updated);
        setEditMode(false);
      });
  };

  const handleDelete = () => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { method: 'DELETE' })
      .then(() => router.push('/users'));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto' }}>
      <h1>User Details</h1>

      {!editMode ? (
        <>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <button onClick={() => setEditMode(true)}>Update</button>
          <button onClick={handleDelete}>Delete</button>
        </>
      ) : (
        <div>
          <input value={name} onChange={e => setName(e.target.value)} />
          <input value={email} onChange={e => setEmail(e.target.value)} />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setEditMode(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
}
