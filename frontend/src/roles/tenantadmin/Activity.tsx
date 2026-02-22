import { useState } from "react";
import Card from "../../components/Card";
import {
  FaUser,
  FaTasks,
  FaChartBar,
  FaPlusCircle,
  
} from "react-icons/fa";

interface Activity {
  id: number;
  type: string;
  title: string;
  description: string;
  time: string;
}

export default function Activity() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const activities: Activity[] = [
    {
      id: 1,
      type: "Lead",
      title: "New Lead Added",
      description: "Rahul Sharma was added as a new lead.",
      time: "Today, 10:20 AM",
    },
    {
      id: 2,
      type: "Task",
      title: "Task Completed",
      description: "Landing page UI task was marked as done.",
      time: "Today, 09:10 AM",
    },
    {
      id: 3,
      type: "Project",
      title: "Project Updated",
      description: "CRM Integration moved to 'In Progress'.",
      time: "Yesterday, 05:45 PM",
    },
    {
      id: 4,
      type: "User",
      title: "User Added",
      description: "New user Priya was added as Marketing Manager.",
      time: "Yesterday, 04:10 PM",
    },
    {
      id: 5,
      type: "Lead",
      title: "Lead Updated",
      description: "Akhil's lead status changed to Qualified.",
      time: "Yesterday, 02:30 PM",
    },
    {
      id: 6,
      type: "Task",
      title: "Task Assigned",
      description: "New API bug fixing task assigned to Arjun.",
      time: "2 days ago, 01:00 PM",
    },
  ];

  const iconMap: any = {
    Lead: <FaPlusCircle color="#3b82f6" />,
    Task: <FaTasks color="#f59e0b" />,
    Project: <FaChartBar color="#22c55e" />,
    User: <FaUser color="#8b5cf6" />,
  };

  const badgeColors: any = {
    Lead: "#3b82f6",
    Task: "#f59e0b",
    Project: "#22c55e",
    User: "#8b5cf6",
  };

  const filtered = activities.filter((a) => {
    return (
      (filter === "All" || a.type === filter) &&
      (a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.description.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Activity Timeline</h1>

      {/* FILTER BAR */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input
          placeholder="Search activity..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: 10, width: 250, borderRadius: 8, border: "1px solid #ccc" }}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
        >
          <option>All</option>
          <option>Lead</option>
          <option>Task</option>
          <option>Project</option>
          <option>User</option>
        </select>
      </div>

      <Card title="Recent Activities">
        <div style={{ paddingLeft: 10 }}>
          {filtered.map((a) => (
            <div key={a.id} style={timelineRow}>
              <div style={timelineIcon}>{iconMap[a.type]}</div>

              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0 }}>{a.title}</h4>
                <p style={{ margin: "4px 0", color: "#555" }}>{a.description}</p>

                <span
                  style={{
                    background: badgeColors[a.type],
                    color: "white",
                    padding: "4px 10px",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                >
                  {a.type}
                </span>

                <p style={{ fontSize: 12, marginTop: 6, color: "#888" }}>{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

const timelineRow: any = {
  display: "flex",
  alignItems: "flex-start",
  gap: 15,
  marginBottom: 20,
  paddingLeft: 10,
  borderLeft: "2px solid #ddd",
};

const timelineIcon: any = {
  background: "white",
  borderRadius: "50%",
  padding: 8,
  border: "2px solid #ddd",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 40,
  height: 40,
};