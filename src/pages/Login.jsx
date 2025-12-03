import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md">
        <form
          onSubmit={handleSubmit}
          className="bg-slate-900 border border-slate-700 rounded-2xl shadow-xl px-6 py-8"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-6">Admin Login</h2>

          <div className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-800 text-white border border-slate-600 focus:ring-2 focus:ring-emerald-500"
                placeholder="admin@example.com"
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
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-xs text-slate-400 text-center mt-4">
            Create your admin account?{" "}
            <Link to="/register" className="text-emerald-400 hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
