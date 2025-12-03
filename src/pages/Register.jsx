import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api.js";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await api.post("/auth/register-admin", { name, email, password });
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md">
        <form
          onSubmit={handleRegister}
          className="bg-slate-900 border border-slate-700 rounded-2xl shadow-xl px-6 py-8"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-6">
            Admin Register
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm">Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-800 text-white border border-slate-600 focus:ring-2 focus:ring-emerald-500"
                placeholder="Admin Name"
                autoComplete="name"
              />
            </div>

            <div>
              <label className="text-slate-300 text-sm">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-800 text-white border border-slate-600 focus:ring-2 focus:ring-emerald-500"
                placeholder="admin@example.com"
                autoComplete="email"
              />
            </div>

            <div>
              <label className="text-slate-300 text-sm">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-800 text-white border border-slate-600 focus:ring-2 focus:ring-emerald-500"
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </div>
          </div>

          {error && (
            <div className="mt-4 text-red-400 bg-red-500/10 border border-red-500/40 rounded px-3 py-2 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 py-2.5 rounded-lg bg-emerald-500 text-slate-900 font-semibold shadow-lg hover:bg-emerald-400 transition"
          >
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="text-xs text-slate-400 text-center mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-emerald-400 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
