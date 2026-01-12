import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('demo');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:4000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, remember })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-xbBackground flex items-center justify-center">
      <div className="w-full max-ggw-md px-4">
        <div className="bg-xbCard shadow-xbCard rounded-xl py-10 px-10">
          {/* Logo + title */}
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="rounded-full bg-gray-100 flex items-center justify-center text-s font-bold text-gray-700 w-[40.67px] h-[40.67px]">
            XB
              </div>
              <div className="text-xl font-bold text-gray-900">XBank</div>
            </div>
            <div className="text-base font-bold text-gray-900 tracking-tight">
              Login to XBank Admin Portal
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-medium text-gray-600">Email</label>
              <div className="relative">
                <input
                  type="text"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-xbAccent focus:border-transparent"
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-xbAccent">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" ry="2" />
                    <polyline points="3 7 12 13 21 7" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-medium text-gray-600">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-xbAccent focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute inset-y-0 right-4 flex items-center text-xbAccent focus:outline-none"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 3l18 18" />
                      <path d="M10.58 10.58A3 3 0 0012 15a3 3 0 002.42-4.42" />
                      <path d="M9.88 5.51A9.77 9.77 0 0112 5c5 0 9 4 10 7-0.39 1.15-1.12 2.33-2.08 3.36" />
                      <path d="M6.61 6.61C4.54 7.76 3.11 9.55 2 12c0.46 1.1 1.16 2.22 2.06 3.23A10.1 10.1 0 008 17.94" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me + forgot */}
            <div className="flex items-center justify-between text-xs mt-1">
              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  className="h-3 w-3 rounded border-gray-300 text-xbAccent focus:ring-xbAccent"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="text-gray-500 hover:text-gray-700"
              >
                Forgot password?
              </button>
            </div>

            {error && (
              <p className="text-xs text-red-500 mt-1">
                {error}
              </p>
            )}

            {/* Login button */}
            <Button type="submit" disabled={loading} className="w-full mt-4">
  {loading ? 'Logging in...' : 'Login'}
</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
