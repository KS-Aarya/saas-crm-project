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

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement
);

export default function AnalystDashboard() {
  const revenueTrend = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Revenue (₹ Lakhs)",
        data: [3.2, 4.1, 5.0, 4.6, 6.2],
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,0.2)",
        tension: 0.4,
      },
    ],
  };

  const sourceComparison = {
    labels: ["Organic", "Paid Ads", "Email", "Referral"],
    datasets: [
      {
        label: "Conversions",
        data: [180, 240, 120, 90],
        backgroundColor: "#10b981",
      },
    ],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Analyst Dashboard</h1>

      {/* KPI CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
        <Card title="Total Revenue"><h2>₹ 28L</h2></Card>
        <Card title="Total Leads"><h2>1,250</h2></Card>
        <Card title="Conversion Rate"><h2>21%</h2></Card>
        <Card title="Avg Deal Size"><h2>₹ 42K</h2></Card>
      </div>

      <br />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card title="Revenue Trend">
          <Line data={revenueTrend} />
        </Card>

        <Card title="Lead Source Comparison">
          <Bar data={sourceComparison} />
        </Card>
      </div>

      <br />

      <Card title="Insights">
        <ul style={{ lineHeight: "1.8" }}>
          <li>Revenue increased 34% compared to last quarter</li>
          <li>Paid Ads generate highest conversions</li>
          <li>Email campaigns need optimization</li>
          <li>Referral leads show highest close ratio</li>
        </ul>
      </Card>
    </div>
  );
}