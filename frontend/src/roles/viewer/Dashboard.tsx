import Card from "../../components/Card";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function ViewerDashboard() {
  const performanceData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Overall Revenue Trend",
        data: [2.5, 3.1, 4.0, 3.8, 5.2],
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,0.2)",
        tension: 0.4,
      },
    ],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Viewer Dashboard</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        <Card title="Total Leads">
          <h2>1,250</h2>
        </Card>
        <Card title="Closed Deals">
          <h2>320</h2>
        </Card>
        <Card title="Revenue">
          <h2>₹ 28L</h2>
        </Card>
      </div>

      <br />

      <Card title="Performance Overview">
        <Line data={performanceData} />
      </Card>

      <br />

      <Card title="Recent Updates">
        <ul style={{ lineHeight: "1.8" }}>
          <li>New campaign launched this week</li>
          <li>Revenue increased by 12%</li>
          <li>5 new enterprise clients onboarded</li>
          <li>System performance stable</li>
        </ul>
      </Card>
    </div>
  );
}