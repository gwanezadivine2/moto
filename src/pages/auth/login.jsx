import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Button from "../../components/ui/button";
import Input from "../../components/ui/input";
import useAuth from "../../hooks/useAuth";
import { loginUser } from "../../services/authservice";
import { validateEmail } from "../../utils/validators";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateEmail(form.email)) return setError("Invalid email address.");
    if (!form.password) return setError("Password is required.");
    try {
      setLoading(true);
      const res = await loginUser(form);
      setUser(res.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-10 max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Login</h2>
      {error && <p className="text-red-500 mb-3">{error}</p>}
      <Input type="email" placeholder="Email" value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <Input type="password" placeholder="Password" value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <Button text={loading ? "Logging in..." : "Login"} type="submit" />
      <p className="mt-3 text-sm">
        <Link to="/forgot-password" className="text-blue-600">Forgot password?</Link>
      </p>
    </form>
  );
}
