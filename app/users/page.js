"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="container">
      <h1>Users</h1>

      {users.map((user) => (
        <div key={user.id} className="user-card">
          <p>
            <strong>{user.name}</strong> — {user.email}
          </p>

          <Link href={`/users/${user.id}`}>
            View
          </Link>
        </div>
      ))}
    </div>
  );
}
