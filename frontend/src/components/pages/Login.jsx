import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../../api/authService";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await authService.login(email, password);
      
      if (response.status) {
        navigate("/dashboard");
      } else {
        setErrorMessage(response.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage(error.message || "An error occurred during login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.35),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.25),_transparent_28%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-12 lg:px-8">
        <div className="grid w-full gap-10 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/60 backdrop-blur-sm md:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <div className="flex flex-col justify-center gap-6 text-left">
            <div>
              <p className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Secure Login
              </p>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Welcome to Pravin Health Nexus.
              </h1>
              <p className="mt-4 max-w-xl text-slate-300 sm:text-lg">
                Sign in to your healthcare operations console for patient flow, appointments, and clinical insights.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Fast Setup</p>
                <p className="mt-3 text-xl font-semibold text-white">One-click access to key metrics</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Responsive UI</p>
                <p className="mt-3 text-xl font-semibold text-white">Optimized for phones, tablets, and desktops</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-[1.75rem] bg-slate-950/95 p-8 shadow-xl shadow-slate-950/40 ring-1 ring-white/10 sm:p-10">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Login</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Sign in to continue</h2>
              </div>
              <div className="inline-flex items-center rounded-full bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200">
                <span className="mr-2 h-2 w-2 rounded-full bg-cyan-400" />
                Online secure
              </div>
            </div>

            <form className="space-y-5" onSubmit={handleLogin} autoComplete="off">
              <div>
                <label className="mb-3 block text-sm font-medium text-slate-300">Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="off"
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-slate-300">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <label className="inline-flex items-center gap-2 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe((prev) => !prev)}
                    className="h-4 w-4 rounded border-slate-700 bg-slate-900 accent-cyan-400"
                  />
                  Remember me
                </label>
                <button type="button" className="text-sm text-cyan-300 transition hover:text-cyan-100">
                  Forgot password?
                </button>
              </div>

              {errorMessage && <p className="text-sm text-rose-400">{errorMessage}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-600 px-5 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Logging in..." : "Login to Dashboard"}
              </button>
            </form>

            <div className="mt-8 border-t border-white/10 pt-6 text-sm text-slate-400">
              <p className="mb-4">Need an account? Contact your administrator for access.</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <span className="rounded-3xl bg-white/5 px-4 py-3 text-center">Secure</span>
                <span className="rounded-3xl bg-white/5 px-4 py-3 text-center">Fast</span>
                <span className="rounded-3xl bg-white/5 px-4 py-3 text-center">Modern</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login