import React, { useState } from 'react';
import { Brain, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axiosInstance.post('/auth/signup', formData);
      // Success — login page pe redirect karo
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#f0f4ff] via-white to-[#f0ebff] p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-10 p-8 border border-gray-100">

        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-[#7b61ff] rounded-xl flex items-center justify-center mb-5 shadow-sm">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-[28px] font-bold text-gray-900 mb-2 tracking-tight">
            Create an account
          </h1>
          <p className="text-gray-500 text-[15px]">
            Get started with QuizCraft for free
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-[14px]">
            {error}
          </div>
        )}

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="name"
              className="block text-[15px] font-medium text-gray-700 mb-2"
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-[15px] font-medium text-gray-700 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-[15px] font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-[#7b61ff]/15 focus:border-[#7b61ff] transition-all outline-none text-gray-900 placeholder-gray-400"
              required
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7b61ff] hover:bg-[#6a50e5] disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium text-[15px] py-3.5 rounded-xl transition-colors duration-200 shadow-sm flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create account'
              )}
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-[15px] text-gray-500">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-[#7b61ff] hover:text-[#5a40d5] font-medium transition-colors focus:outline-none"
          >
            Sign in
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Signup;
