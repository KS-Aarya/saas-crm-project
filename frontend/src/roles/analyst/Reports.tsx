import { useState } from "react";
import Card from "../../components/Card";

export default function Reports() {
  const [search, setSearch] = useState("");

  const data = [
    { id: 1, client: "Infosys", revenue: "₹2,40,000", source: "Paid Ads", status: "Closed" },
    { id: 2, client: "TCS", revenue: "₹1,80,000", source: "Organic", status: "Closed" },
    { id: 3, client: "Wipro", revenue: "₹90,000", source: "Email", status: "Lost" },
    { id: 4, client: "Zoho", revenue: "₹1,20,000", source: "Referral", status: "Closed" },
  ];

  const filtered = data.filter((d) =>
    d.client.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Advanced Reports</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Search client..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
            width: 250,
          }}
        />
      </div>

      <Card title="Revenue Breakdown">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#e5e7eb", textAlign: "left" }}>
              <th style={th}>Client</th>
              <th style={th}>Revenue</th>
              <th style={th}>Source</th>
              <th style={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                <td style={td}>{row.client}</td>
                <td style={td}>{row.revenue}</td>
                <td style={td}>{row.source}</td>
                <td style={td}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <br />

      <Card title="Data Summary">
        <p><b>Total Closed Deals:</b> 3</p>
        <p><b>Total Revenue:</b> ₹ 5,40,000</p>
        <p><b>Best Performing Source:</b> Paid Ads</p>
      </Card>
    </div>
  );
}

const th: any = { padding: 10 };
const td: any = { padding: 10, borderBottom: "1px solid #eee" };