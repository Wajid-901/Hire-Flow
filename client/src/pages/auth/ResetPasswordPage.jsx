import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { BsEyeFill, BsEyeSlashFill, BsArrowRight } from 'react-icons/bs';
import axiosInstance from '../../api/axiosInstance';
import Logo from '../../components/common/Logo';

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post(`/auth/reset-password/${token}`, {
        password: formData.password,
      });
      if (response.data.success) {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password. The link may have expired.');
    } finally {
      setLoading(false);
    }
  };

  const meetsLength = formData.password.length >= 8;
  const meetsMatch  = formData.password === formData.confirmPassword && formData.password.length > 0;

  if (success) {
    return (
      <div className="min-h-screen bg-[#0b0d10] flex items-center justify-center p-6">
        <div className="w-full max-w-sm text-center">
          <Logo size={32} className="mb-8 mx-auto" />
          <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white mb-2 tracking-tight">Password updated</h2>
          <p className="text-sm text-gray-500 mb-8">
            Your password has been reset. Redirecting you to sign in…
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold transition-all"
          >
            Go to sign in <BsArrowRight />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0d10] flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo size={32} className="mb-8" />
          <h1 className="text-2xl font-bold text-white tracking-[-0.02em] mb-2">
            Set a new password
          </h1>
          <p className="text-sm text-gray-500">
            Choose something strong and memorable.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-950/40 border border-red-800/40 text-red-300 text-sm">
              <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5" />
              {error}
            </div>
          )}

          {/* New password */}
          <div>
            <label htmlFor="password" className="block text-xs font-medium text-gray-400 mb-2 tracking-wide">
              New password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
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
                aria-label={showPassword ? 'Hide' : 'Show'}
              >
                {showPassword ? <BsEyeSlashFill size={16} /> : <BsEyeFill size={16} />}
              </button>
            </div>
          </div>

          {/* Confirm password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-xs font-medium text-gray-400 mb-2 tracking-wide">
              Confirm password
            </label>
            <div className="relative">
              <input
                type={showConfirm ? 'text' : 'password'}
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
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 transition-colors"
                aria-label={showConfirm ? 'Hide' : 'Show'}
              >
                {showConfirm ? <BsEyeSlashFill size={16} /> : <BsEyeFill size={16} />}
              </button>
            </div>
          </div>

          {/* Requirements */}
          <div className="space-y-1.5 pt-1">
            <p className={`flex items-center gap-2 text-xs transition-colors ${meetsLength ? 'text-teal-400' : 'text-gray-600'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${meetsLength ? 'bg-teal-400' : 'bg-gray-700'}`} />
              At least 8 characters
            </p>
            <p className={`flex items-center gap-2 text-xs transition-colors ${meetsMatch ? 'text-teal-400' : 'text-gray-600'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${meetsMatch ? 'bg-teal-400' : 'bg-gray-700'}`} />
              Passwords match
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Resetting…
              </span>
            ) : (
              'Reset password'
            )}
          </button>

          <div className="text-center pt-1">
            <Link to="/login" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
              Back to sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
