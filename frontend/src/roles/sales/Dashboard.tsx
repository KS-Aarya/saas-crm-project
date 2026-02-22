import Card from "../../components/Card";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement,
} from "chart.js";

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  ArcElement
);

export default function SalesDashboard() {
  const leadsLineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Leads Generated",
        data: [80, 120, 150, 170, 210],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
      },
    ],
  };

  const revenueBarData = {
    labels: ["Product A", "Product B", "Product C"],
    datasets: [
      {
        label: "Revenue (₹ Lakhs)",
        data: [12, 18, 25],
        backgroundColor: ["#2563eb", "#3b82f6", "#60a5fa"],
      },
    ],
  };

  const statusPieData = {
    labels: ["Closed Won", "Closed Lost", "In Progress"],
    datasets: [
      {
        data: [45, 20, 60],
        backgroundColor: ["#16a34a", "#dc2626", "#fbbf24"],
      },
    ],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Sales Manager Dashboard</h1>

      {/* TOP CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
        <Card title="Total Leads"><h2>650</h2></Card>
        <Card title="Deals Closed"><h2>105</h2></Card>
        <Card title="Conversion Rate"><h2>16.1%</h2></Card>
        <Card title="Monthly Revenue"><h2>₹ 4,20,000</h2></Card>
      </div>

      <br />

      {/* CHARTS */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        <Card title="Lead Growth Trend">
          <Line data={leadsLineData} />
        </Card>

        <Card title="Deal Status Distribution">
          <Doughnut data={statusPieData} />
        </Card>
      </div>

      <br />

      <Card title="Product Revenue Comparison">
        <Bar data={revenueBarData} />
      </Card>

      <br />

      <Card title="Upcoming Follow-ups">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", background: "#e5e7eb" }}>
              <th style={{ padding: 10 }}>Client</th>
              <th>Date</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: 10 }}>Infosys</td>
              <td>Feb 25</td>
              <td>Follow-up</td>
              <td>₹ 1,20,000</td>
            </tr>
            <tr>
              <td style={{ padding: 10 }}>TCS</td>
              <td>Feb 28</td>
              <td>Negotiation</td>
              <td>₹ 3,50,000</td>
            </tr>
            <tr>
              <td style={{ padding: 10 }}>Zoho Corp</td>
              <td>Mar 03</td>
              <td>Proposal Sent</td>
              <td>₹ 2,10,000</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}