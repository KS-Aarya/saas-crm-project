import { useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

interface DecodedToken {
  role: string;
  username: string;
}

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/token/",
        form
      );

      const { access, refresh } = response.data;

      // Save tokens
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      // Decode token
      const decoded: any = jwtDecode(access);
      console.log("DECODED TOKEN:", decoded);
      localStorage.setItem("role", decoded.role);

      // Redirect based on role
      switch (decoded.role) {
        case "SUPER_ADMIN":
          navigate("/superadmin/dashboard");
          break;
        case "TENANT_ADMIN":
          navigate("/tenantadmin/dashboard");
          break;
        case "SALES":
          navigate("/sales/dashboard");
          break;
        case "MARKETING":
          navigate("/marketing/dashboard");
          break;
        case "ANALYST":
          navigate("/analyst/dashboard");
          break;
        case "VIEWER":
          navigate("/viewer/dashboard");
          break;
        default:
          navigate("/login");
      }

    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2>Login</h2>

        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          style={input}
        />

        <button onClick={handleLogin} style={button}>
          Login
        </button>
      </div>
    </div>
  );
}

const container: any = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3f4f6",
};

const card: any = {
  background: "white",
  padding: 30,
  borderRadius: 10,
  width: 300,
  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
};

const input: any = {
  width: "100%",
  padding: 10,
  marginBottom: 15,
  borderRadius: 6,
  border: "1px solid #ccc",
};

const button: any = {
  width: "100%",
  padding: 10,
  background: "#2563eb",
  color: "white",
  borderRadius: 6,
  border: "none",
  cursor: "pointer",
};