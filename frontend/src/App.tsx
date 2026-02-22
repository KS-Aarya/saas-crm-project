import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AppLayout from "./layout/AppLayout";

/* ================= SUPER ADMIN ================= */
import SuperAdminDashboard from "./roles/superadmin/Dashboard";
import SuperAdminTenants from "./roles/superadmin/Tenants";
import SuperAdminUsers from "./roles/superadmin/Users";
import SuperAdminReports from "./roles/superadmin/Reports";
import SuperAdminActivity from "./roles/superadmin/Activity";
import SuperAdminSettings from "./roles/superadmin/Settings";

/* ================= TENANT ADMIN ================= */
import TenantAdminDashboard from "./roles/tenantadmin/Dashboard";
import TenantUsers from "./roles/tenantadmin/Users";
import TenantLeads from "./roles/tenantadmin/Leads";
import TenantProjects from "./roles/tenantadmin/Projects";
import TenantReports from "./roles/tenantadmin/Reports";
import TenantSettings from "./roles/tenantadmin/Settings";
import TenantActivity from "./roles/tenantadmin/Activity";

/* ================= SALES ================= */
import SalesDashboard from "./roles/sales/Dashboard";
import SalesLeads from "./roles/sales/Leads";
import SalesTasks from "./roles/sales/Tasks";
import SalesTargets from "./roles/sales/Targets";

/* ================= MARKETING ================= */
import MarketingDashboard from "./roles/marketing/Dashboard";
import Campaigns from "./roles/marketing/Campaigns";
import Audience from "./roles/marketing/Audience";

/* ================= ANALYST ================= */
import AnalystDashboard from "./roles/analyst/Dashboard";
import AnalystReports from "./roles/analyst/Reports";

/* ================= VIEWER ================= */
import ViewerDashboard from "./roles/viewer/Dashboard";
import ViewerReports from "./roles/viewer/Reports";

/* ================= PROTECTED ROUTE ================= */
const ProtectedRoute = ({ role, children }: any) => {
  const stored = localStorage.getItem("role");

  if (!stored || stored.toUpperCase() !== role.toUpperCase()) {
    return <Navigate to="/login" />;
  }

  return <AppLayout>{children}</AppLayout>;
};

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* ================= SUPER ADMIN ================= */}
      <Route path="/superadmin/dashboard" element={
        <ProtectedRoute role="SUPER_ADMIN">
          <SuperAdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/superadmin/tenants" element={
        <ProtectedRoute role="SUPER_ADMIN">
          <SuperAdminTenants />
        </ProtectedRoute>
      } />
      <Route path="/superadmin/users" element={
        <ProtectedRoute role="SUPER_ADMIN">
          <SuperAdminUsers />
        </ProtectedRoute>
      } />
      <Route path="/superadmin/reports" element={
        <ProtectedRoute role="SUPER_ADMIN">
          <SuperAdminReports />
        </ProtectedRoute>
      } />
      <Route path="/superadmin/activity" element={
        <ProtectedRoute role="SUPER_ADMIN">
          <SuperAdminActivity />
        </ProtectedRoute>
      } />
      <Route path="/superadmin/settings" element={
        <ProtectedRoute role="SUPER_ADMIN">
          <SuperAdminSettings />
        </ProtectedRoute>
      } />

      {/* ================= TENANT ADMIN ================= */}
      <Route path="/tenantadmin/dashboard" element={
        <ProtectedRoute role="TENANT_ADMIN">
          <TenantAdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/tenantadmin/users" element={
        <ProtectedRoute role="TENANT_ADMIN">
          <TenantUsers />
        </ProtectedRoute>
      } />
      <Route path="/tenantadmin/leads" element={
        <ProtectedRoute role="TENANT_ADMIN">
          <TenantLeads />
        </ProtectedRoute>
      } />
      <Route path="/tenantadmin/projects" element={
        <ProtectedRoute role="TENANT_ADMIN">
          <TenantProjects />
        </ProtectedRoute>
      } />
      <Route path="/tenantadmin/reports" element={
        <ProtectedRoute role="TENANT_ADMIN">
          <TenantReports />
        </ProtectedRoute>
      } />
      <Route path="/tenantadmin/settings" element={
        <ProtectedRoute role="TENANT_ADMIN">
          <TenantSettings />
        </ProtectedRoute>
      } />
      <Route path="/tenantadmin/activity" element={
        <ProtectedRoute role="TENANT_ADMIN">
          <TenantActivity />
        </ProtectedRoute>
      } />

      {/* ================= SALES ================= */}
      <Route path="/sales/dashboard" element={
        <ProtectedRoute role="SALES">
          <SalesDashboard />
        </ProtectedRoute>
      } />
      <Route path="/sales/leads" element={
        <ProtectedRoute role="SALES">
          <SalesLeads />
        </ProtectedRoute>
      } />
      <Route path="/sales/tasks" element={
        <ProtectedRoute role="SALES">
          <SalesTasks />
        </ProtectedRoute>
      } />
      <Route path="/sales/targets" element={
        <ProtectedRoute role="SALES">
          <SalesTargets />
        </ProtectedRoute>
      } />

      {/* ================= MARKETING ================= */}
      <Route path="/marketing/dashboard" element={
        <ProtectedRoute role="MARKETING">
          <MarketingDashboard />
        </ProtectedRoute>
      } />
      <Route path="/marketing/campaigns" element={
        <ProtectedRoute role="MARKETING">
          <Campaigns />
        </ProtectedRoute>
      } />
      <Route path="/marketing/audience" element={
        <ProtectedRoute role="MARKETING">
          <Audience />
        </ProtectedRoute>
      } />

      {/* ================= ANALYST ================= */}
      <Route path="/analyst/dashboard" element={
        <ProtectedRoute role="ANALYST">
          <AnalystDashboard />
        </ProtectedRoute>
      } />
      <Route path="/analyst/reports" element={
        <ProtectedRoute role="ANALYST">
          <AnalystReports />
        </ProtectedRoute>
      } />

      {/* ================= VIEWER ================= */}
      <Route path="/viewer/dashboard" element={
        <ProtectedRoute role="VIEWER">
          <ViewerDashboard />
        </ProtectedRoute>
      } />
      <Route path="/viewer/reports" element={
        <ProtectedRoute role="VIEWER">
          <ViewerReports />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}