import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BsEyeFill, BsEyeSlashFill, BsArrowRight } from "react-icons/bs";
import useAuth from "../../hooks/useAuth";
import { register as registerApi, getCurrentUser, login } from "../../api/authApi";
import Logo from "../../components/common/Logo";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { login: loginContext } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      setIsLoading(false);
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    try {
      const registerResponse = await registerApi({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      if (registerResponse.success) {
        const loginResponse = await login({ email: formData.email, password: formData.password });
        if (loginResponse.success && loginResponse.token) {
          const userData = loginResponse.user || (await getCurrentUser()).data;
          loginContext({ user: userData, token: loginResponse.token });
          navigate("/dashboard");
        }
      } else {
        setError(registerResponse.message || "Registration failed. Please try again.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const pwLen = formData.password.length;
  const strength = pwLen >= 8 ? "strong" : pwLen >= 5 ? "medium" : "weak";
  const strengthColor = strength === "strong" ? "bg-teal-500" : strength === "medium" ? "bg-amber-500" : "bg-red-500";
  const strengthWidth = strength === "strong" ? "w-full" : strength === "medium" ? "w-2/3" : "w-1/3";

  return (
    <div className="min-h-screen bg-[#0b0d10] flex">

      {/* ── Left panel ── */}
      <div className="hidden lg:flex flex-col w-[480px] shrink-0 relative overflow-hidden border-r border-white/[0.06]">
        {/* Subtle noise */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: "128px",
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glow */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(20,184,166,0.10) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 flex flex-col h-full px-12 py-12">
          <Logo size={36} />

          <div className="flex-1 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-teal-500 mb-5">
              Free for everyone
            </p>
            <h2 className="text-[2.6rem] font-bold leading-[1.08] tracking-[-0.03em] text-white mb-5">
              Track every step<br />
              of your search.
            </h2>
            <p className="text-[0.9375rem] text-gray-500 leading-relaxed max-w-[320px]">
              Applications, interviews, offers — organized in one calm, focused dashboard.
            </p>

            {/* Mini stat row */}
            <div className="flex gap-8 mt-10">
              {[
                { value: "Free", label: "Forever" },
                { value: "∞", label: "Applications" },
                { value: "0", label: "Credit cards" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-bold text-white tracking-tight">{s.value}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-600">Built for students, freshers &amp; developers.</p>
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">

        {/* Mobile logo */}
        <div className="lg:hidden mb-10">
          <Logo size={32} />
        </div>

        <div className="w-full max-w-[400px]">
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-white mb-1.5">
              Create your account
            </h1>
            <p className="text-[0.875rem] text-gray-500">
              Already have one?{" "}
              <Link to="/login" className="text-teal-400 hover:text-teal-300 transition-colors font-medium">
                Sign in
              </Link>
            </p>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-3 p-3.5 rounded-lg bg-red-950/40 border border-red-800/40 text-red-300 text-sm">
              <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-medium text-gray-400 mb-2 tracking-wide">
                Full name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-gray-100 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-500/60 focus:border-teal-500/60 transition-all text-sm"
                placeholder="Jane Smith"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-gray-400 mb-2 tracking-wide">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-gray-100 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-500/60 focus:border-teal-500/60 transition-all text-sm"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-medium text-gray-400 mb-2 tracking-wide">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-gray-100 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-500/60 focus:border-teal-500/60 transition-all text-sm"
                  placeholder="Min. 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <BsEyeSlashFill size={16} /> : <BsEyeFill size={16} />}
                </button>
              </div>
              {/* Strength bar */}
              {formData.password && (
                <div className="mt-2 h-0.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 ${strengthColor} ${strengthWidth}`} />
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-medium text-gray-400 mb-2 tracking-wide">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-gray-100 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-500/60 focus:border-teal-500/60 transition-all text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <BsEyeSlashFill size={16} /> : <BsEyeFill size={16} />}
                </button>
              </div>
            </div>

            {/* Terms checkbox */}
            <label className="flex items-start gap-3 cursor-pointer group pt-1">
              <input
                type="checkbox"
                required
                className="mt-0.5 w-4 h-4 rounded border-white/20 bg-white/5 text-teal-500 focus:ring-teal-500/40 focus:ring-offset-0 shrink-0"
              />
              <span className="text-xs text-gray-500 leading-relaxed group-hover:text-gray-400 transition-colors">
                I agree to the{" "}
                <Link to="/terms" className="text-gray-400 hover:text-teal-400 transition-colors">Terms of Service</Link>
                {" "}and{" "}
                <Link to="/privacy-policy" className="text-gray-400 hover:text-teal-400 transition-colors">Privacy Policy</Link>
              </span>
            </label>

            <button
              type="submit"
              disabled={isLoading}
              className="group w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-1"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Creating account…
                </span>
              ) : (
                <>
                  Create account
                  <BsArrowRight className="group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.06]" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-[#0b0d10] text-xs text-gray-600">or</span>
            </div>
          </div>

          {/* Google placeholder */}
          <button
            type="button"
            disabled
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-lg border border-white/[0.08] bg-white/[0.02] text-gray-600 text-sm cursor-not-allowed select-none"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" opacity=".4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" opacity=".4"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" opacity=".4"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" opacity=".4"/>
            </svg>
            Google Sign-In — coming soon
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
