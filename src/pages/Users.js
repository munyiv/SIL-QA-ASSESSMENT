import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { fetchUsers } from "../api";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers().then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="app-bg">
      <Navbar />
      <div className="card card-center">
        <h2 className="title-primary" style={{ marginBottom: "16px" }}>Users</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {users.map((user) => (
            <li
              key={user.id}
              className="card"
              style={{ marginBottom: "12px", padding: "16px" }}
            >
              <div style={{ fontWeight: 600, color: "#334155" }}>{user.name}</div>
              <div className="text-muted" style={{ fontSize: "0.95rem" }}>{user.email}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Users;
