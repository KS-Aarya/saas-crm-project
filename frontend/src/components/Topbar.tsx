export default function Topbar() {
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  return (
    <div style={topbar}>
      <h3>Welcome {username}</h3>
      <span>{role}</span>
    </div>
  );
}

const topbar = {
  height: 60,
  background: "white",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 20px",
  borderBottom: "1px solid #ddd",
};