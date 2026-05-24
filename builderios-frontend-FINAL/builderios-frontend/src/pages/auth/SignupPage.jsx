import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]     = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = 'Name is required';
    if (!form.email)        e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password)     e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'At least 8 characters';
    else if (!/\d/.test(form.password)) e.password = 'Include at least one number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const result = await signup(form);
    setLoading(false);
    if (result.success) {
      toast.success('Account created! Welcome to BuilderOS 🚀');
      navigate('/dashboard', { replace: true });
    } else {
      toast.error(result.message || 'Signup failed');
    }
  };

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: '' }));
  };

  return (
    <div className="min-h-screen bg-[#05050b] flex items-center justify-center px-4"
      style={{ backgroundImage: 'radial-gradient(#1e1e30 1px, transparent 1px)', backgroundSize: '24px 24px' }}>

      <div className="absolute w-96 h-96 bg-purple-500/3 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-sm relative z-10 animate-[fadeUp_.3s_ease_forwards]">
        <div className="text-center mb-8">
          <div className="w-11 h-11 bg-[#00cfff] rounded-xl flex items-center justify-center text-black font-bold text-lg mx-auto mb-4">B</div>
          <h1 className="text-xl font-bold text-slate-100 tracking-tight">Create your OS</h1>
          <p className="text-sm text-slate-500 mt-1">Free forever · No credit card needed</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col gap-4">
              <Input
                label="Full Name"
                type="text"
                placeholder="Alex Chen"
                value={form.name}
                onChange={set('name')}
                error={errors.name}
                autoComplete="name"
                autoFocus
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={set('email')}
                error={errors.email}
                autoComplete="email"
              />
              <Input
                label="Password"
                type="password"
                placeholder="Min. 8 chars with a number"
                value={form.password}
                onChange={set('password')}
                error={errors.password}
                autoComplete="new-password"
              />

              <Button type="submit" loading={loading} className="w-full mt-1">
                Create Account →
              </Button>

              <p className="text-center text-xs text-slate-600">
                By signing up you agree to our Terms & Privacy Policy
              </p>
            </div>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-[#00cfff] hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
