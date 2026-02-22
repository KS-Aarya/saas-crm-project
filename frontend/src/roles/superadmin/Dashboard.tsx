import Card from "../../components/Card";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, BarElement, CategoryScale, LinearScale, PointElement);

export default function SuperAdminDashboard() {
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "System Usage (%)",
        data: [40, 55, 60, 75, 80],
        borderColor: "#0065ff",
        backgroundColor: "rgba(0,101,255,0.3)",
      },
    ],
  };

  const barData = {
    labels: ["Company A", "Company B", "Company C"],
    datasets: [
      {
        label: "Active Users",
        data: [120, 90, 150],
        backgroundColor: ["#0065ff", "#33a1fd", "#66c2ff"],
      },
    ],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Super Admin Dashboard</h1>

      {/* TOP CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        <Card title="Total Tenants">
          <h2>32</h2>
        </Card>
        <Card title="Total Users">
          <h2>1,245</h2>
        </Card>
        <Card title="System Health">
          <h2>99.8%</h2>
        </Card>
      </div>

      <br />

      {/* CHARTS */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card title="System Usage Trend">
          <Line data={lineData} />
        </Card>

        <Card title="Active Users Per Tenant">
          <Bar data={barData} />
        </Card>
      </div>

      <br />

      {/* STATUS BOARD */}
      <Card title="Tenant Activity Summary">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", background: "#eaeaea" }}>
              <th style={{ padding: 10 }}>Tenant</th>
              <th>Status</th>
              <th>Active Users</th>
              <th>Plan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: 10 }}>Company A</td>
              <td>Active</td>
              <td>120</td>
              <td>Premium</td>
            </tr>
            <tr>
              <td style={{ padding: 10 }}>Company B</td>
              <td>Inactive</td>
              <td>90</td>
              <td>Basic</td>
            </tr>
            <tr>
              <td style={{ padding: 10 }}>Company C</td>
              <td>Active</td>
              <td>150</td>
              <td>Enterprise</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}