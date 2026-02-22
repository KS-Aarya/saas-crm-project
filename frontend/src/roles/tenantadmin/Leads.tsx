import { useState } from "react";
import Card from "../../components/Card";

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  source: string;
  priority: string;
}

export default function Leads() {
  const [search, setSearch] = useState("");

  const [leads, setLeads] = useState<Lead[]>([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@example.com",
      phone: "9876543210",
      status: "New",
      source: "Website",
      priority: "High",
    },
    {
      id: 2,
      name: "Priya K",
      email: "priya@example.com",
      phone: "9988776655",
      status: "Contacted",
      source: "Referral",
      priority: "Medium",
    },
    {
      id: 3,
      name: "Akhil",
      email: "akhil@example.com",
      phone: "9008007001",
      status: "Qualified",
      source: "LinkedIn",
      priority: "Low",
    },
  ]);

  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editLead, setEditLead] = useState<Lead | null>(null);

  const openAddModal = () => {
    setEditLead(null);
    setModalOpen(true);
  };

  const openEditModal = (lead: Lead) => {
    setEditLead(lead);
    setModalOpen(true);
  };

  const deleteLead = (id: number) => {
    setLeads(leads.filter((l) => l.id !== id));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const newLead = {
      id: editLead?.id || Date.now(),
      name: form.get("name")!.toString(),
      email: form.get("email")!.toString(),
      phone: form.get("phone")!.toString(),
      status: form.get("status")!.toString(),
      source: form.get("source")!.toString(),
      priority: form.get("priority")!.toString(),
    };

    if (editLead) {
      setLeads(leads.map((l) => (l.id === editLead.id ? newLead : l)));
    } else {
      setLeads([...leads, newLead]);
    }

    setModalOpen(false);
  };

  const filteredLeads = leads.filter((l) => {
    return (
      l.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterStatus === "All" || l.status === filterStatus) &&
      (filterPriority === "All" || l.priority === filterPriority)
    );
  });

  const badgeStyle = (value: string) => {
    const colors: any = {
      New: "#0094ff",
      Contacted: "#ffa500",
      Qualified: "#22c55e",
      High: "#ef4444",
      Medium: "#f59e0b",
      Low: "#3b82f6",
    };
    return {
      background: colors[value] || "#888",
      padding: "4px 10px",
      borderRadius: 8,
      color: "white",
      fontSize: 12,
    };
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Leads Management</h1>

      <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
        <button
          onClick={openAddModal}
          style={{
            background: "#0065ff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: 8,
          }}
        >
          + Add Lead
        </button>

        <input
          placeholder="Search leads..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 10,
            width: 240,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        >
          <option>All</option>
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
        </select>

        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <Card title="Leads List">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#eaeaea" }}>
            <tr>
              <th style={{ padding: 10 }}>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Source</th>
              <th>Priority</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.map((l) => (
              <tr key={l.id}>
                <td style={{ padding: 10 }}>{l.name}</td>
                <td>{l.email}</td>
                <td>{l.phone}</td>
                <td>
                  <span style={badgeStyle(l.status)}>{l.status}</span>
                </td>
                <td>{l.source}</td>
                <td>
                  <span style={badgeStyle(l.priority)}>{l.priority}</span>
                </td>

                <td>
                  <button
                    onClick={() => openEditModal(l)}
                    style={{ marginRight: 10 }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteLead(l.id)}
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
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: 25,
              borderRadius: 12,
              width: 450,
            }}
          >
            <h3>{editLead ? "Edit Lead" : "Add Lead"}</h3>

            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input
                name="name"
                defaultValue={editLead?.name}
                required
                style={inputStyle}
              />

              <label>Email</label>
              <input
                name="email"
                type="email"
                defaultValue={editLead?.email}
                required
                style={inputStyle}
              />

              <label>Phone</label>
              <input
                name="phone"
                defaultValue={editLead?.phone}
                required
                style={inputStyle}
              />

              <label>Status</label>
              <select
                name="status"
                defaultValue={editLead?.status}
                style={inputStyle}
              >
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
              </select>

              <label>Source</label>
              <select
                name="source"
                defaultValue={editLead?.source}
                style={inputStyle}
              >
                <option>Website</option>
                <option>Referral</option>
                <option>LinkedIn</option>
                <option>Event</option>
              </select>

              <label>Priority</label>
              <select
                name="priority"
                defaultValue={editLead?.priority}
                style={inputStyle}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <button type="submit" style={submitBtn}>Save</button>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                style={cancelBtn}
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

const inputStyle: any = {
  width: "100%",
  padding: 10,
  marginBottom: 12,
  borderRadius: 8,
  border: "1px solid #ccc",
};

const submitBtn: any = {
  background: "#0065ff",
  color: "white",
  padding: "10px 20px",
  borderRadius: 8,
  border: "none",
};

const cancelBtn: any = {
  marginLeft: 10,
  padding: "10px 20px",
  borderRadius: 8,
  background: "#ddd",
};