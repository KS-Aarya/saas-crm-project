import { useState } from "react";
import Card from "../../components/Card";

export default function Users() {
  const [search, setSearch] = useState("");

  const [users, setUsers] = useState([
    { id: 1, name: "Admin User", email: "admin@crm.com", role: "Super Admin", status: "Active" },
    { id: 2, name: "John Manager", email: "john@company.com", role: "Tenant Admin", status: "Active" },
    { id: 3, name: "Priya Sales", email: "priya@sales.com", role: "Sales Manager", status: "Suspended" },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<any>(null);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const newUser = {
      id: editUser?.id || Date.now(),
      name: form.get("name")!.toString(),
      email: form.get("email")!.toString(),
      role: form.get("role")!.toString(),
      status: form.get("status")!.toString(),
    };

    if (editUser) {
      setUsers(users.map(u => (u.id === editUser.id ? newUser : u)));
    } else {
      setUsers([...users, newUser]);
    }

    setModalOpen(false);
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>System Users</h1>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <button
          style={{ padding: "10px 20px", background: "#0065ff", color: "white", borderRadius: 8 }}
          onClick={() => { setEditUser(null); setModalOpen(true); }}
        >
          + Add User
        </button>

        <input
          placeholder="Search users..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
        />
      </div>

      <Card title="User List">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#eee" }}>
            <tr>
              <th style={{ padding: 10 }}>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td style={{ padding: 10 }}>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.status}</td>

                <td>
                  <button
                    onClick={() => { setEditUser(u); setModalOpen(true); }}
                    style={{ marginRight: 10 }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => setUsers(users.filter(x => x.id !== u.id))}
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
        <div style={overlay}>
          <div style={modalBox}>
            <h3>{editUser ? "Edit User" : "Add User"}</h3>

            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input name="name" defaultValue={editUser?.name} style={input} required />

              <label>Email</label>
              <input name="email" defaultValue={editUser?.email} style={input} type="email" required />

              <label>Role</label>
              <select name="role" defaultValue={editUser?.role} style={input}>
                <option>Super Admin</option>
                <option>Tenant Admin</option>
                <option>Sales Manager</option>
                <option>Marketing Manager</option>
                <option>Analyst</option>
                <option>Viewer</option>
              </select>

              <label>Status</label>
              <select name="status" defaultValue={editUser?.status} style={input}>
                <option>Active</option>
                <option>Suspended</option>
              </select>

              <button type="submit" style={saveBtn}>Save</button>
              <button type="button" style={cancelBtn} onClick={() => setModalOpen(false)}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const input: any = {
  width: "100%",
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
  marginBottom: 12,
};

const overlay: any = {
  position: "fixed",
  top: 0, left: 0, width: "100%", height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modalBox: any = {
  background: "white",
  padding: 20,
  borderRadius: 12,
  width: 400,
};

const saveBtn = {
  padding: "10px 20px",
  background: "#0065ff",
  color: "white",
  borderRadius: 8,
  border: "none",
};

const cancelBtn = {
  marginLeft: 10,
  padding: "10px 20px",
  background: "#ddd",
  borderRadius: 8,
};