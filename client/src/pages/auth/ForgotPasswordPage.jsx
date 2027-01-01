import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BsEnvelope, BsArrowLeft } from 'react-icons/bs';
import axiosInstance from '../../api/axiosInstance';
import Logo from '../../components/common/Logo';

const ForgotPasswordPage = () => {
  const [email, setEmail]     = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState(false);
  const [slow, setSlow]       = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setSlow(false);

    const slowTimer = setTimeout(() => setSlow(true), 8000);

    try {
      const response = await axiosInstance.post(
        '/auth/forgot-password',
        { email },
        { timeout: 60000 }
      );
      if (response.data.success) setSuccess(true);
    } catch (err) {
      if (err.code === 'ECONNABORTED') {
        setError('The server is taking too long to respond. Please try again in a moment.');
      } else {
        setError(err.response?.data?.message || 'Failed to send reset link. Please try again.');
      }
    } finally {
      clearTimeout(slowTimer);
      setLoading(false);
      setSlow(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0b0d10] flex items-center justify-center p-6">
        <div className="w-full max-w-sm text-center">
          <div className="mb-6">
            <Logo size={32} />
          </div>
          {/* Icon */}
          <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center mx-auto mb-6">
            <BsEnvelope className="text-2xl text-teal-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2 tracking-tight">Check your inbox</h2>
          <p className="text-sm text-gray-400 mb-1">
            We sent a reset link to
          </p>
          <p className="text-sm font-medium text-gray-200 mb-6">{email}</p>
          <p className="text-xs text-gray-600 mb-8">
            Didn't get it? Check your spam folder or try again.
          </p>
          <button
            onClick={() => { setSuccess(false); setError(''); }}
            className="w-full mb-3 py-2.5 rounded-lg border border-white/[0.08] bg-white/[0.04] text-gray-300 text-sm font-medium hover:bg-white/[0.07] transition-all"
          >
            Try a different email
          </button>
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            <BsArrowLeft className="text-xs" />
            Back to sign in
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
            Reset your password
          </h1>
          <p className="text-sm text-gray-500">
            Enter your email and we'll send you a reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-950/40 border border-red-800/40 text-red-300 text-sm">
              <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5" />
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2 tracking-wide">
              Email address
            </label>
            <div className="relative">
              <BsEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600 text-sm" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                disabled={loading}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-gray-100 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-teal-500/60 focus:border-teal-500/60 disabled:opacity-60 transition-all text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {slow ? 'Server is waking up…' : 'Sending…'}
              </span>
            ) : (
              'Send reset link'
            )}
          </button>

          {slow && (
            <p className="text-xs text-gray-500 text-center leading-relaxed">
              Our server is starting up (cold start — ~30 seconds). Please don't close this page.
            </p>
          )}

          <div className="text-center pt-1">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              <BsArrowLeft className="text-xs" />
              Back to sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
