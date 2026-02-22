import Card from "../../components/Card";

export default function ViewerReports() {
  const reports = [
    { id: 1, client: "Infosys", revenue: "₹2,40,000", status: "Closed" },
    { id: 2, client: "TCS", revenue: "₹1,80,000", status: "Closed" },
    { id: 3, client: "Wipro", revenue: "₹90,000", status: "Lost" },
    { id: 4, client: "Zoho", revenue: "₹1,20,000", status: "Closed" },
  ];

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Viewer Reports</h1>

      <Card title="Revenue Report (Read-Only)">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#e5e7eb", textAlign: "left" }}>
              <th style={th}>Client</th>
              <th style={th}>Revenue</th>
              <th style={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id}>
                <td style={td}>{r.client}</td>
                <td style={td}>{r.revenue}</td>
                <td style={td}>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <br />

      <Card title="Summary">
        <p><b>Total Closed Deals:</b> 3</p>
        <p><b>Total Revenue:</b> ₹ 5,40,000</p>
        <p><b>Access Level:</b> View Only</p>
      </Card>
    </div>
  );
}

const th: any = { padding: 10 };
const td: any = { padding: 10, borderBottom: "1px solid #eee" };