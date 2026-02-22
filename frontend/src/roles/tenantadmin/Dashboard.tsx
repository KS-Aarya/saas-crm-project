import Card from "../../components/Card";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, BarElement, ArcElement, CategoryScale, LinearScale, PointElement);

export default function TenantAdminDashboard() {
  const userGrowthData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "New Users Added",
        data: [10, 22, 18, 40, 35, 48],
        borderColor: "#0065ff",
        backgroundColor: "rgba(0, 101, 255, 0.3)",
        tension: 0.4,
      },
    ],
  };

  const leadsData = {
    labels: ["New", "Working", "Closed", "Lost"],
    datasets: [
      {
        label: "Leads Count",
        data: [40, 65, 30, 10],
        backgroundColor: ["#3389ff", "#66b3ff", "#99ccff", "#cce5ff"],
      },
    ],
  };

  const projectStatusData = {
    labels: ["On Track", "Delayed", "Completed"],
    datasets: [
      {
        data: [60, 15, 25],
        backgroundColor: ["#33cc99", "#ff9933", "#0065ff"],
      },
    ],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 25 }}>Tenant Admin Dashboard</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        <Card title="Total Users"><h2>145</h2></Card>
        <Card title="Total Leads"><h2>210</h2></Card>
        <Card title="Active Projects"><h2>12</h2></Card>
      </div>

      <br />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card title="User Growth Trend (6 Months)">
          <Line data={userGrowthData} />
        </Card>
        <Card title="Lead Status Breakdown">
          <Bar data={leadsData} />
        </Card>
      </div>

      <br />

      <Card title="Project Status Summary">
        <div style={{ width: "300px", margin: "0 auto" }}>
          <Doughnut data={projectStatusData} />
        </div>
      </Card>

      <br />

      <Card title="User List">
        <table style={{ width: "100%" }}>
          <thead style={{ background: "#eaeaea" }}>
            <tr>
              <th style={{ padding: 10 }}>Name</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr><td style={{ padding: 10 }}>Aarya</td><td>Manager</td><td>Active</td></tr>
            <tr><td style={{ padding: 10 }}>Manoj</td><td>Sales Executive</td><td>Active</td></tr>
            <tr><td style={{ padding: 10 }}>Preethi</td><td>Support</td><td>Inactive</td></tr>
          </tbody>
        </table>
      </Card>

      <br />

      <Card title="Recent Activities">
        <ul style={{ lineHeight: "1.8" }}>
          <li>User “Aarya” added a new Lead</li>
          <li>Project “Website Revamp” marked as Completed</li>
          <li>User “Manoj” updated the Sales Pipeline</li>
          <li>New Campaign launched by Marketing Team</li>
        </ul>
      </Card>
    </div>
  );
}