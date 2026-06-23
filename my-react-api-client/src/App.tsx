import { useEffect, useState } from "react";
import "./App.css";

interface User {
  id: number;
  name: string;
  email: string;
}

const API_URL = "http://localhost:3000/api/users";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchUsers = async () => {
    try {
      const response = await fetch(API_URL);
      const result = await response.json();

      if (result.status === "success") {
        setUsers(result.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const clearForm = () => {
    setName("");
    setEmail("");
    setEditingId(null);
  };

  const handleSubmit = async () => {
    if (!name || !email) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      if (editingId === null) {
        await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email }),
        });

        alert("Thêm thành công");
      } else {
        await fetch(`${API_URL}/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email }),
        });

        alert("Cập nhật thành công");
      }

      clearForm();
      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (user: User) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn xóa?")) return;

    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchUsers();
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Quản Lý Người Dùng</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Nhập tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {editingId === null ? "Thêm" : "Cập nhật"}
        </button>

        {editingId !== null && (
          <button className="cancel-btn" onClick={clearForm}>
            Hủy
          </button>
        )}
      </div>

      <input
        className="search-box"
        type="text"
        placeholder="Tìm theo tên..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Email</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(user)}
                >
                  Sửa
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(user.id)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;