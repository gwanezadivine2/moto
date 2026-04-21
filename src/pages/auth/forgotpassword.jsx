import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/button";
import Input from "../../components/ui/input";
import api from "../../services/api";
import { validateEmail } from "../../utils/validators";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setMessage("");
    if (!validateEmail(email)) return setError("Invalid email address.");
    try {
      setLoading(true);
      await api.post("/forgot-password", { email });
      setMessage("If that email exists, a reset link has been sent.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-10 max-w-md mx-auto">
      <h2 className="text-2xl mb-4">Forgot Password</h2>
      {error && <p className="text-red-500 mb-3">{error}</p>}
      {message && <p className="text-green-600 mb-3">{message}</p>}
      <Input type="email" placeholder="Enter your email" value={email}
        onChange={(e) => setEmail(e.target.value)} />
      <Button text={loading ? "Sending..." : "Send Reset Link"} type="submit" />
      <p className="mt-3 text-sm">
        <Link to="/login" className="text-blue-600">Back to Login</Link>
      </p>
    </form>
  );
}
