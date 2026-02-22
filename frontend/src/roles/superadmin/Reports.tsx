import Card from "../../components/Card";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  Tooltip,
  Legend
);

export default function Reports() {
  // -----------------------
  // KPI Cards
  // -----------------------
  const kpis = [
    { label: "Total Tenants", value: "32" },
    { label: "Total Users", value: "1,245" },
    { label: "Monthly Revenue", value: "₹4.8L" },
    { label: "API Requests This Month", value: "1.8M" },
  ];

  // -----------------------
  // Chart 1: Tenant-wise User Count
  // -----------------------
  const tenantUserChart = {
    labels: ["Acme", "TechNova", "BrightWorks", "SolveIt", "WebLabs"],
    datasets: [
      {
        label: "Users",
        data: [120, 90, 60, 110, 45],
        backgroundColor: "#0065ff",
      },
    ],
  };

  // -----------------------
  // Chart 2: Monthly Revenue Trend
  // -----------------------
  const revenueTrendChart = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Revenue (in Lakhs)",
        data: [3.2, 3.5, 4.0, 4.3, 4.8],
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.2)",
        tension: 0.4,
      },
    ],
  };

  // -----------------------
  // Chart 3: Plan Distribution
  // -----------------------
  const planDistributionChart = {
    labels: ["Free", "Basic", "Pro", "Enterprise"],
    datasets: [
      {
        data: [10, 12, 8, 2],
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
      },
    ],
  };

  // -----------------------
  // Chart 4: API Load Over Time
  // -----------------------
  const apiLoadChart = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "API Requests (in thousands)",
        data: [150, 180, 210, 200, 240, 300, 260],
        borderColor: "#8b5cf6",
        backgroundColor: "rgba(139,92,246,0.2)",
        tension: 0.4,
      },
    ],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Global Reports & Analytics</h1>

      {/* KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
          marginBottom: 20,
        }}
      >
        {kpis.map((k) => (
          <Card key={k.label}>
            <h2>{k.value}</h2>
            <p style={{ color: "#555" }}>{k.label}</p>
          </Card>
        ))}
      </div>

      {/* CHART GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        <Card title="Tenant-wise User Count">
          <Bar data={tenantUserChart} />
        </Card>

        <Card title="Monthly Revenue Trend">
          <Line data={revenueTrendChart} />
        </Card>

        <Card title="Plan Distribution Across Tenants">
          <Doughnut data={planDistributionChart} />
        </Card>

        <Card title="Weekly API Load">
          <Line data={apiLoadChart} />
        </Card>
      </div>

      {/* SUMMARY SECTION */}
      <Card title="Summary Insights" style={{ marginTop: 20 }}>
        <ul style={{ fontSize: 15, lineHeight: "28px" }}>
          <li>• Most popular plan: <b>Basic</b></li>
          <li>• Highest revenue month: <b>May</b></li>
          <li>• Highest API load: <b>Saturday</b></li>
          <li>• Tenant with most users: <b>Acme</b></li>
          <li>• Total churn rate this quarter: <b>3.7%</b></li>
        </ul>
      </Card>
    </div>
  );
}