import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Button from "../../components/ui/button";
import Input from "../../components/ui/input";
import { registerUser } from "../../services/authservice";
import { validateEmail, validatePassword } from "../../utils/validators";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) return setError("Name is required.");
    if (!validateEmail(form.email)) return setError("Invalid email address.");
    if (!validatePassword(form.password)) return setError("Password must be at least 6 characters.");
    try {
      setLoading(true);
      await registerUser(form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="p-10 max-w-md mx-auto" onSubmit={handleSubmit}>
      <h2 className="text-2xl mb-4">Register</h2>
      {error && <p className="text-red-500 mb-3">{error}</p>}
      <Input type="text" placeholder="Name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <Input type="email" placeholder="Email" value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <Input type="password" placeholder="Password" value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <Button text={loading ? "Registering..." : "Register"} type="submit" />
      <p className="mt-3 text-sm">
        Already have an account? <Link to="/login" className="text-blue-600">Login</Link>
      </p>
    </form>
  );
}
