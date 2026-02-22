import Card from "../../components/Card";
import { Line, Pie, Bar } from "react-chartjs-2";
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

export default function MarketingDashboard() {
  const campaignReach = {
    labels: ["Campaign A", "Campaign B", "Campaign C"],
    datasets: [
      {
        label: "Reach",
        data: [5200, 4100, 6800],
        backgroundColor: ["#0065ff", "#33a1fd", "#66c2ff"],
      },
    ],
  };

  const leadFunnel = {
    labels: ["Visited", "Engaged", "Converted"],
    datasets: [
      {
        data: [5000, 2500, 700],
        backgroundColor: ["#66b3ff", "#3389ff", "#0065ff"],
      },
    ],
  };

  const performanceTrend = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "Monthly Conversions",
        data: [80, 120, 150, 110, 160],
        borderColor: "#0065ff",
        backgroundColor: "rgba(0,101,255,0.3)",
        tension: 0.4,
      },
    ],
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Marketing Dashboard</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        <Card title="Total Leads"><h2>520</h2></Card>
        <Card title="Active Campaigns"><h2>6</h2></Card>
        <Card title="Conversion Rate"><h2>18%</h2></Card>
      </div>

      <br />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card title="Campaign Reach Overview">
          <Bar data={campaignReach} />
        </Card>

        <Card title="Lead Funnel">
          <Pie data={leadFunnel} />
        </Card>
      </div>

      <br />

      <Card title="Conversion Trend">
        <Line data={performanceTrend} />
      </Card>

      <br />

      <Card title="Recent Marketing Activities">
        <ul style={{ lineHeight: "1.8" }}>
          <li>Campaign A launched successfully</li>
          <li>Social media engagement increased by 12%</li>
          <li>Email automation workflow updated</li>
          <li>New landing page designed for lead capture</li>
        </ul>
      </Card>
    </div>
  );
}