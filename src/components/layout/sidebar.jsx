import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/dashboard/users", label: "Users" },
  { to: "/dashboard/riders", label: "Riders" },
  { to: "/dashboard/companies", label: "Companies" },
  { to: "/dashboard/cooperatives", label: "Cooperatives" },
  { to: "/dashboard/rides", label: "Rides" },
  { to: "/dashboard/reports", label: "Reports" },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-64 bg-blue-700 text-white min-h-screen p-4 flex flex-col">
      <h1 className="text-xl font-bold mb-6">Motor System</h1>
      <ul className="flex-1 space-y-2">
        {links.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className="block hover:bg-blue-600 px-2 py-1 rounded">{label}</Link>
          </li>
        ))}
      </ul>
      <button onClick={handleLogout}
        className="mt-4 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded">
        Logout
      </button>
    </div>
  );
}
