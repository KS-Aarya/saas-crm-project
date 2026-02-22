import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const role = localStorage.getItem("role") || "";
  const location = useLocation();

  const menu: any = {
    SUPER_ADMIN: [
      { name: "Dashboard", path: "/superadmin/dashboard" },
      { name: "Tenants", path: "/superadmin/tenants" },
      { name: "Users", path: "/superadmin/users" },
      { name: "Reports", path: "/superadmin/reports" },
      { name: "Activity", path: "/superadmin/activity" },
      { name: "Settings", path: "/superadmin/settings" },
    ],
    TENANT_ADMIN: [
      { name: "Dashboard", path: "/tenantadmin/dashboard" },
      { name: "Users", path: "/tenantadmin/users" },
      { name: "Leads", path: "/tenantadmin/leads" },
      { name: "Projects", path: "/tenantadmin/projects" },
      { name: "Reports", path: "/tenantadmin/reports" },
      { name: "Settings", path: "/tenantadmin/settings" },
    ],
    SALES: [
      { name: "Dashboard", path: "/sales/dashboard" },
      { name: "Leads", path: "/sales/leads" },
      { name: "Tasks", path: "/sales/tasks" },
      { name: "Targets", path: "/sales/targets" },
    ],
    MARKETING: [
      { name: "Dashboard", path: "/marketing/dashboard" },
      { name: "Campaigns", path: "/marketing/campaigns" },
      { name: "Audience", path: "/marketing/audience" },
    ],
    ANALYST: [
      { name: "Dashboard", path: "/analyst/dashboard" },
      { name: "Reports", path: "/analyst/reports" },
    ],
    VIEWER: [
      { name: "Dashboard", path: "/viewer/dashboard" },
      { name: "Reports", path: "/viewer/reports" },
    ],
  };

  return (
    <div style={sidebarStyle}>
      <h2 style={{ padding: 20 }}>CRM Pro</h2>

      {menu[role]?.map((item: any) => (
        <Link
          key={item.path}
          to={item.path}
          style={{
            ...linkStyle,
            background:
              location.pathname === item.path ? "#1e40af" : "transparent",
          }}
        >
          {item.name}
        </Link>
      ))}

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}
        style={logoutStyle}
      >
        Logout
      </button>
    </div>
  );
}

const sidebarStyle = {
  width: 240,
  height: "100vh",
  background: "#111827",
  color: "white",
  display: "flex",
  flexDirection: "column" as const,
};

const linkStyle = {
  padding: "12px 20px",
  color: "white",
  textDecoration: "none",
};

const logoutStyle = {
  marginTop: "auto",
  padding: 15,
  background: "#dc2626",
  border: "none",
  color: "white",
  cursor: "pointer",
};