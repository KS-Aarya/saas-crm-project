import { useState } from "react";
import Card from "../../components/Card";

interface Tenant {
  id: number;
  name: string;
  plan: string;
  users: number;
  status: string;
}

const Tenants = () => {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTenant, setEditTenant] = useState<Tenant | null>(null);

  const [tenants, setTenants] = useState<Tenant[]>([
    { id: 1, name: "Acme Corp", plan: "Pro", users: 42, status: "Active" },
    { id: 2, name: "BrightTech", plan: "Enterprise", users: 120, status: "Active" },
    { id: 3, name: "QuickLabs", plan: "Basic", users: 11, status: "Suspended" },
  ]);

  const filtered = tenants.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const tenant: Tenant = {
      id: editTenant?.id || Date.now(),
      name: form.get("name")!.toString(),
      plan: form.get("plan")!.toString(),
      users: Number(form.get("users")),
      status: form.get("status")!.toString(),
    };

    if (editTenant) {
      setTenants(tenants.map((t) => (t.id === editTenant.id ? tenant : t)));
    } else {
      setTenants([...tenants, tenant]);
    }

    setModalOpen(false);
  };

  const deleteTenant = (id: number) =>
    setTenants(tenants.filter((t) => t.id !== id));

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Tenant Management</h1>

      {/* Top Controls */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <button
          onClick={() => {
            setEditTenant(null);
            setModalOpen(true);
          }}
          style={primaryBtn}
        >
          + Add Tenant
        </button>

        <input
          placeholder="Search tenant..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchInput}
        />
      </div>

      {/* Tenant Table */}
      <Card title="Tenant List">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={tableHeader}>
              <th style={th}>Name</th>
              <th style={th}>Plan</th>
              <th style={th}>Users</th>
              <th style={th}>Status</th>
              <th style={th}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td style={td}>{t.name}</td>
                <td style={td}>{t.plan}</td>
                <td style={td}>{t.users}</td>
                <td style={td}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 6,
                      color: "white",
                      background:
                        t.status === "Active" ? "#16a34a" : "#dc2626",
                    }}
                  >
                    {t.status}
                  </span>
                </td>
                <td style={td}>
                  <button
                    onClick={() => {
                      setEditTenant(t);
                      setModalOpen(true);
                    }}
                    style={editBtn}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTenant(t.id)}
                    style={deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Modal */}
      {modalOpen && (
        <div style={overlay}>
          <div style={modalBox}>
            <h3>{editTenant ? "Edit Tenant" : "Add Tenant"}</h3>

            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input
                name="name"
                defaultValue={editTenant?.name}
                required
                style={input}
              />

              <label>Plan</label>
              <select
                name="plan"
                defaultValue={editTenant?.plan || "Basic"}
                style={input}
              >
                <option>Free</option>
                <option>Basic</option>
                <option>Pro</option>
                <option>Enterprise</option>
              </select>

              <label>No. of Users</label>
              <input
                type="number"
                name="users"
                defaultValue={editTenant?.users}
                required
                style={input}
              />

              <label>Status</label>
              <select
                name="status"
                defaultValue={editTenant?.status || "Active"}
                style={input}
              >
                <option>Active</option>
                <option>Suspended</option>
              </select>

              <div style={{ marginTop: 15 }}>
                <button type="submit" style={primaryBtn}>
                  Save
                </button>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={secondaryBtn}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tenants;

/* ================== STYLES ================== */

const primaryBtn: any = {
  padding: "10px 20px",
  background: "#2563eb",
  color: "white",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
};

const secondaryBtn: any = {
  marginLeft: 10,
  padding: "10px 20px",
  background: "#ddd",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
};

const editBtn: any = {
  marginRight: 10,
  padding: "6px 12px",
  borderRadius: 6,
  border: "none",
  background: "#fbbf24",
  cursor: "pointer",
};

const deleteBtn: any = {
  padding: "6px 12px",
  borderRadius: 6,
  border: "none",
  background: "#ef4444",
  color: "white",
  cursor: "pointer",
};

const searchInput: any = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
  width: 250,
};

const input: any = {
  width: "100%",
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
  marginBottom: 12,
};

const tableHeader: any = {
  background: "#f3f4f6",
  textAlign: "left",
};

const th: any = { padding: 10 };
const td: any = { padding: 10, borderBottom: "1px solid #eee" };

const overlay: any = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modalBox: any = {
  background: "white",
  padding: 25,
  borderRadius: 12,
  width: 420,
};