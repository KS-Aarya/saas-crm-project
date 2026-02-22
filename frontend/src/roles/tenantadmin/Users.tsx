import { useState } from "react";
import Card from "../../components/Card";

interface User {
  id: number;
  name: string;
  role: string;
  status: string;
}

export default function Users() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Aarya", role: "Manager", status: "Active" },
    { id: 2, name: "Manoj", role: "Sales Executive", status: "Active" },
    { id: 3, name: "Preethi", role: "Support", status: "Inactive" },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);

  const roles = ["Manager", "Sales Executive", "Support", "Marketing", "Admin"];

  const openAddModal = () => {
    setEditUser(null);
    setModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setEditUser(user);
    setModalOpen(true);
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const name = form.get("name")?.toString() || "";
    const role = form.get("role")?.toString() || "";
    const status = form.get("status")?.toString() || "Active";

    if (editUser) {
      setUsers(
        users.map((u) =>
          u.id === editUser.id ? { ...u, name, role, status } : u
        )
      );
    } else {
      setUsers([
        ...users,
        { id: Date.now(), name, role, status },
      ]);
    }

    setModalOpen(false);
  };

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>User Management</h1>

      <button
        onClick={openAddModal}
        style={{
          background: "#0065ff",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: 8,
          marginBottom: 20,
        }}
      >
        + Add User
      </button>

      <Card title="Users">
        <input
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 10,
            width: "40%",
            marginBottom: 20,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#eaeaea" }}>
            <tr>
              <th style={{ padding: 10 }}>Name</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td style={{ padding: 10 }}>{u.name}</td>
                <td>{u.role}</td>
                <td>{u.status}</td>
                <td>
                  <button
                    onClick={() => openEditModal(u)}
                    style={{ marginRight: 10 }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteUser(u.id)}
                    style={{ color: "red" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {modalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0,
            width: "100%", height: "100%",
            background: "rgba(0,0,0,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: 25,
              borderRadius: 12,
              width: 400,
            }}
          >
            <h3>{editUser ? "Edit User" : "Add User"}</h3>

            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input
                name="name"
                defaultValue={editUser?.name}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  marginBottom: 10,
                  borderRadius: 8,
                  border: "1px solid #ccc",
                }}
              />

              <label>Role</label>
              <select
                name="role"
                defaultValue={editUser?.role}
                required
                style={{
                  width: "100%",
                  padding: 10,
                  marginBottom: 10,
                  borderRadius: 8,
                  border: "1px solid #ccc",
                }}
              >
                {roles.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>

              <label>Status</label>
              <select
                name="status"
                defaultValue={editUser?.status || "Active"}
                style={{
                  width: "100%",
                  padding: 10,
                  marginBottom: 20,
                  borderRadius: 8,
                  border: "1px solid #ccc",
                }}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <button
                type="submit"
                style={{
                  background: "#0065ff",
                  color: "white",
                  padding: "10px 20px",
                  borderRadius: 8,
                  border: "none",
                }}
              >
                Save
              </button>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={{
                  marginLeft: 10,
                  padding: "10px 20px",
                  borderRadius: 8,
                  background: "#ddd",
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}