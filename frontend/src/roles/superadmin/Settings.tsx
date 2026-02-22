import { useState } from "react";
import Card from "../../components/Card";

export default function Settings() {
  const [systemConfig, setSystemConfig] = useState({
    companyName: "CRM Cloud Suite",
    supportEmail: "support@crmcloud.com",
    themeColor: "#0065ff",
    logsRetention: "90",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setSystemConfig((prev) => ({ ...prev, [name]: value }));
  };

  const save = () => {
    alert("Settings updated successfully!");
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>System Settings</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* General Settings */}
        <Card title="General Configuration">
          <label>System Name</label>
          <input
            name="companyName"
            value={systemConfig.companyName}
            onChange={handleChange}
            style={input}
          />

          <label>Support Email</label>
          <input
            name="supportEmail"
            value={systemConfig.supportEmail}
            onChange={handleChange}
            style={input}
          />

          <button style={btn} onClick={save}>
            Save Changes
          </button>
        </Card>

        {/* Appearance */}
        <Card title="Appearance">
          <label>Theme Color</label>
          <input
            type="color"
            name="themeColor"
            value={systemConfig.themeColor}
            onChange={handleChange}
            style={{ width: 70, height: 40, cursor: "pointer" }}
          />

          <button style={btn} onClick={save}>
            Update Theme
          </button>
        </Card>

        {/* Logs */}
        <Card title="Security & Logs">
          <label>Logs Retention (days)</label>
          <select
            name="logsRetention"
            value={systemConfig.logsRetention}
            onChange={handleChange}
            style={input}
          >
            <option value="30">30 Days</option>
            <option value="60">60 Days</option>
            <option value="90">90 Days</option>
            <option value="180">180 Days</option>
          </select>

          <button
            style={{
              ...btn,
              background: "#ef4444",
            }}
            onClick={() => alert("API Keys Reset!")}
          >
            Reset API Keys
          </button>
        </Card>

        {/* Billing */}
        <Card title="Billing Settings">
          <p><b>Current Billing Provider:</b> Stripe</p>
          <p><b>Invoice Email:</b> accounts@crmcloud.com</p>

          <button
            style={{ ...btn, background: "#10b981" }}
            onClick={() => alert("Billing Portal Opened")}
          >
            Open Billing Portal
          </button>
        </Card>
      </div>
    </div>
  );
}

const input: any = {
  width: "100%",
  padding: 10,
  marginBottom: 12,
  border: "1px solid #ccc",
  borderRadius: 8,
};

const btn: any = {
  padding: "10px 20px",
  background: "#0065ff",
  color: "white",
  borderRadius: 8,
  border: "none",
  marginTop: 10,
};