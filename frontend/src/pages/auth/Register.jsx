import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate registration
    navigate('/');
  };

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Join us today and start sharing your world"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Full Name
            </label>
            <Input 
              type="text" 
              placeholder="John Doe" 
              icon={User}
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Email Address
            </label>
            <Input 
              type="email" 
              placeholder="you@example.com" 
              icon={Mail}
              required 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Input 
                type={showPassword ? 'text' : 'password'} 
                placeholder="Create a strong password" 
                icon={Lock}
                required 
              />
              <button 
                type="button"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Must be at least 8 characters long.
            </p>
          </div>
        </div>

        <Button type="submit" className="w-full text-base py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300">
          Create Account
        </Button>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-gray-900 hover:text-[#FF9F1C] transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
}
