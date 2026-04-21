import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div>
      <nav className="bg-blue-600 text-white p-4 flex justify-between">
        <h1>Motor System</h1>
        <div>
          <Link to="/login" className="mr-4">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <div className="text-center p-10">
        <h1 className="text-4xl font-bold">Motor Rider Management</h1>
        <p>Manage riders and cooperatives easily</p>
      </div>
    </div>
  );
}