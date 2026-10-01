import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [form, setForm]       = useState({ email: '', password: '' });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const result = await login(form);
    setLoading(false);
    if (result.success) {
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    } else {
      toast.error(result.message || 'Login failed');
    }
  };

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: '' }));
  };

  return (
    <div
      className="min-h-screen bg-[#05050b] flex items-center justify-center px-4"
      style={{ backgroundImage: 'radial-gradient(#1e1e30 1px, transparent 1px)', backgroundSize: '24px 24px' }}
    >
      <div className="absolute w-96 h-96 bg-[#00cfff]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm relative z-10 animate-[fadeUp_.3s_ease_forwards]">
        {/* Logo */}
        <div className="text-center mb-8">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-black font-bold text-lg mx-auto mb-4"
            style={{ background: '#00cfff' }}
          >B</div>
          <h1 className="text-xl font-bold text-slate-100 tracking-tight">Welcome back</h1>
          <p className="text-sm text-slate-500 mt-1">BuilderOS — Your AI Life OS</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col gap-4">

              {/* Email */}
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={set('email')}
                error={errors.email}
                autoComplete="email"
                autoFocus
              />

              {/* Password with show/hide */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={set('password')}
                    autoComplete="current-password"
                    className={`pr-12 ${errors.password ? 'border-red-500/60' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 transition-colors text-xs"
                  >
                    {showPass ? '🙈 Hide' : '👁 Show'}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-400">{errors.password}</p>
                )}
              </div>

              {/* Forgot password */}
              <div className="flex justify-end -mt-2">
                <button
                  type="button"
                  onClick={() => toast('Please contact support to reset your password — dev@builderios.com', { icon: '📧' })}
                  className="text-xs text-[#00cfff] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <Button type="submit" loading={loading} className="w-full">
                Sign In →
              </Button>

            </div>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-5">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#00cfff] hover:underline font-medium">
            Create one free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;