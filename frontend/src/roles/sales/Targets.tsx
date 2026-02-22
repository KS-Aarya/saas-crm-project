import { useState } from "react";
import Card from "../../components/Card";
import { FaPlus, FaTrash } from "react-icons/fa";

interface Task {
  id: number;
  title: string;
  due: string;
  status: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Follow up with Infosys", due: "2026-02-25", status: "Pending" },
    { id: 2, title: "Prepare proposal for TCS", due: "2026-02-28", status: "In Progress" },
  ]);

  const [newTask, setNewTask] = useState({
    title: "",
    due: "",
  });

  const addTask = () => {
    if (!newTask.title || !newTask.due) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask.title,
        due: newTask.due,
        status: "Pending",
      },
    ]);

    setNewTask({ title: "", due: "" });
  };

  const deleteTask = (id: number) =>
    setTasks(tasks.filter((t) => t.id !== id));

  const updateStatus = (id: number, status: string) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Sales Tasks</h1>

      <Card title="Add New Task">
        <div style={{ display: "flex", gap: 10 }}>
          <input
            placeholder="Task Title"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            style={input}
          />
          <input
            type="date"
            value={newTask.due}
            onChange={(e) => setNewTask({ ...newTask, due: e.target.value })}
            style={input}
          />
          <button onClick={addTask} style={btn}>
            <FaPlus /> Add
          </button>
        </div>
      </Card>

      <br />

      <Card title="Task List">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#e5e7eb", textAlign: "left" }}>
              <th style={th}>Task</th>
              <th style={th}>Due Date</th>
              <th style={th}>Status</th>
              <th style={th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td style={td}>{task.title}</td>
                <td style={td}>{task.due}</td>
                <td style={td}>
                  <select
                    value={task.status}
                    onChange={(e) => updateStatus(task.id, e.target.value)}
                    style={statusSelect}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </td>
                <td style={td}>
                  <FaTrash
                    style={{ cursor: "pointer", color: "red" }}
                    onClick={() => deleteTask(task.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

const input: any = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
  width: "100%",
};

const btn: any = {
  padding: "10px 15px",
  background: "#2563eb",
  color: "white",
  borderRadius: 8,
  border: "none",
  display: "flex",
  alignItems: "center",
  gap: 5,
  cursor: "pointer",
};

const th: any = { padding: 10 };
const td: any = { padding: 10, borderBottom: "1px solid #eee" };

const statusSelect: any = {
  padding: 5,
  borderRadius: 6,
};