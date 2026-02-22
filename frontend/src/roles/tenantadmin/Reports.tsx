import { Bar, Line, Doughnut } from "react-chartjs-2";
import Card from "../../components/Card";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Reports() {
  const kpi = [
    { label: "Total Leads", value: 320 },
    { label: "Sales Closed", value: 89 },
    { label: "Revenue", value: "₹12.4L" },
    { label: "Conversion Rate", value: "27%" },
  ];

  const leadSourceData = {
    labels: ["Website", "Referral", "LinkedIn", "Email", "Event"],
    datasets: [
      {
        data: [120, 80, 60, 40, 20],
        backgroundColor: ["#3b82f6", "#10b981", "#6366f1", "#f59e0b", "#ef4444"],
      },
    ],
  };

  const monthlySalesData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales Closed",
        data: [20, 25, 30, 40, 35, 50],
        borderColor: "#0065ff",
        backgroundColor: "rgba(0,101,255,0.2)",
        tension: 0.4,
      },
    ],
  };

  const revenueBarData = {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    datasets: [
      {
        label: "Revenue (Lakhs)",
        data: [3.2, 4.1, 2.8, 5.0],
        backgroundColor: "#22c55e",
      },
    ],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Reports & Analytics</h1>

      {/* KPI GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 20,
          marginBottom: 20,
        }}
      >
        {kpi.map((box) => (
          <Card key={box.label}>
            <h3>{box.value}</h3>
            <p style={{ color: "#555" }}>{box.label}</p>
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
        {/* Lead Source Pie */}
        <Card title="Lead Sources">
          <Doughnut data={leadSourceData} />
        </Card>

        {/* Monthly Sales Line Chart */}
        <Card title="Monthly Sales Trend">
          <Line data={monthlySalesData} />
        </Card>

        {/* Revenue Bar Chart */}
        <Card title="Quarterly Revenue">
          <Bar data={revenueBarData} />
        </Card>

        {/* Sales Summary */}
        <Card title="Sales Summary">
          <ul style={{ fontSize: 15, lineHeight: "28px" }}>
            <li>• Best performing month: <b>June</b></li>
            <li>• Most leads came from: <b>Website</b></li>
            <li>• Highest quarter revenue: <b>Q4</b></li>
            <li>• Average lead-to-sale time: <b>9 days</b></li>
            <li>• Campaign success rate: <b>76%</b></li>
          </ul>
        </Card>
      </div>
    </div>
  );
}