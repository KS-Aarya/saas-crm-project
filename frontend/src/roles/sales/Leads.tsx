import { useEffect, useState } from "react";
import axios from "../../utils/axiosInstance";

interface Lead {
  id: number;
  name: string;
  email: string;
  status: string;
}

export default function SalesLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "NEW",
  });

  const fetchLeads = async () => {
    const res = await axios.get("leads/");
    setLeads(res.data);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleCreate = async () => {
    await axios.post("leads/", form);
    setForm({ name: "", email: "", status: "NEW" });
    fetchLeads();
  };

  return (
    <div>
      <h2>Sales Leads</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option value="NEW">New</option>
          <option value="CONTACTED">Contacted</option>
          <option value="WON">Won</option>
          <option value="LOST">Lost</option>
        </select>

        <button onClick={handleCreate}>Add Lead</button>
      </div>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}