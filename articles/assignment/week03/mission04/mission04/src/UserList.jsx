import { useEffect, useState } from "react";
import './UserList.css';

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("https://reqres.in/api/users?page=1", {
          headers: { "x-api-key": "reqres-free-v1" }
        });
        const json = await res.json();
        if (!json.data) {
          console.error("Data is undefined", json);
          return;
        }
        setUsers(json.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    }
    fetchUsers();
  }, []);
    return (
    <div className="user-list-container">
        {users.map(({ id, email, first_name, last_name, avatar }) => (
        <div key={id} className="user-card">
            <img src={avatar} alt="avatar" className="user-avatar" />
            <div className="user-name">{first_name} {last_name}</div>
            <div className="user-email">{email}</div>
        </div>
        ))}
    </div>
    );
}