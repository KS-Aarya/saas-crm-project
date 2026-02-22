import { useState } from "react";
import Card from "../../components/Card";

export default function Audience() {
  const [segments,] = useState([
    { id: 1, name: "Enterprise Clients", count: 320 },
    { id: 2, name: "Startup Founders", count: 210 },
    { id: 3, name: "SMB Businesses", count: 450 },
  ]);

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Audience Segments</h1>

      <Card title="Segment Overview">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#e5e7eb", textAlign: "left" }}>
              <th style={th}>Segment Name</th>
              <th style={th}>Audience Count</th>
            </tr>
          </thead>
          <tbody>
            {segments.map((segment) => (
              <tr key={segment.id}>
                <td style={td}>{segment.name}</td>
                <td style={td}>{segment.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <br />

      <Card title="Insights">
        <ul style={{ lineHeight: "1.8" }}>
          <li>Enterprise clients show highest conversion</li>
          <li>Startup segment growing 12% monthly</li>
          <li>SMB segment drives 40% campaign engagement</li>
        </ul>
      </Card>
    </div>
  );
}

const th: any = { padding: 10 };
const td: any = { padding: 10, borderBottom: "1px solid #eee" };