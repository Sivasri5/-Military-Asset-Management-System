import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Menu</h3>
      <Link to="/">Dashboard</Link>
      <Link to="/assets">Assets</Link>
      <Link to="/login">Login</Link>
    </div>
  );
}
