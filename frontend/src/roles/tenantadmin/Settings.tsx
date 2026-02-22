import { useState } from "react";
import Card from "../../components/Card";

export default function Settings() {
  const [company, setCompany] = useState({
    name: "Acme Solutions Pvt Ltd",
    address: "Bangalore, India",
    phone: "+91 98765 43210",
    industry: "Software",
    themeColor: "#0065ff",
    logo: "",
  });

  const [logoPreview, setLogoPreview] = useState("");

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setCompany((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogo = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setLogoPreview(url);
    setCompany((prev) => ({ ...prev, logo: file.name }));
  };

  const saveSettings = () => {
    alert("Company settings updated!");
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Company Settings</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Company Profile */}
        <Card title="Company Profile">
          <label>Company Name</label>
          <input
            name="name"
            value={company.name}
            onChange={handleChange}
            style={input}
          />

          <label>Address</label>
          <textarea
            name="address"
            value={company.address}
            onChange={handleChange}
            style={{ ...input, height: 80 }}
          />

          <label>Phone</label>
          <input
            name="phone"
            value={company.phone}
            onChange={handleChange}
            style={input}
          />

          <label>Industry</label>
          <input
            name="industry"
            value={company.industry}
            onChange={handleChange}
            style={input}
          />

          <button style={saveBtn} onClick={saveSettings}>
            Save Profile
          </button>
        </Card>

        {/* Branding */}
        <Card title="Branding & Logo">
          <label>Upload Logo</label>
          <input type="file" onChange={handleLogo} style={input} />

          {logoPreview && (
            <img
              src={logoPreview}
              alt="logo preview"
              style={{
                width: 120,
                height: 120,
                marginTop: 10,
                borderRadius: 10,
                objectFit: "cover",
                border: "1px solid #ddd",
              }}
            />
          )}

          <label style={{ marginTop: 20 }}>Theme Color</label>
          <input
            type="color"
            name="themeColor"
            value={company.themeColor}
            onChange={handleChange}
            style={{ width: 80, height: 45, cursor: "pointer" }}
          />

          <button style={saveBtn} onClick={saveSettings}>
            Save Branding
          </button>
        </Card>

        {/* Billing */}
        <Card title="Billing Information">
          <p>
            <strong>Current Plan:</strong> Pro Plan
          </p>
          <p>
            <strong>Next Billing Date:</strong> 15 March 2026
          </p>
          <p>
            <strong>Billing Email:</strong> billing@acme.com
          </p>

          <button
            style={{
              padding: "10px 20px",
              background: "#22c55e",
              color: "white",
              borderRadius: 8,
              marginTop: 10,
            }}
          >
            Upgrade Plan
          </button>
        </Card>

        {/* Security */}
        <Card title="Security Settings">
          <p>For demo purpose, settings are static.</p>

          <button
            style={{
              padding: "10px 20px",
              background: "#ef4444",
              color: "white",
              borderRadius: 8,
              marginTop: 10,
            }}
          >
            Reset API Keys
          </button>
        </Card>
      </div>
    </div>
  );
}

const input: any = {
  width: "100%",
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
  marginBottom: 12,
};

const saveBtn: any = {
  padding: "10px 20px",
  background: "#0065ff",
  color: "white",
  borderRadius: 8,
  border: "none",
  marginTop: 10,
};