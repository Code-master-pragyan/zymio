import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Loader2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { updateEarningsProfile } from '../../api/earnings';

export function Register() {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Demo Earnings State
  const [setupEarnings, setSetupEarnings] = useState(false);
  const [accountHolderName, setAccountHolderName] = useState('');
  const [demoAccountNumber, setDemoAccountNumber] = useState('');
  const [preferredPayoutMethod, setPreferredPayoutMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const success = await register({ fullName, username, email, password });
    
    if (success) {
      if (setupEarnings) {
        try {
          await updateEarningsProfile({
            earningsEnabled: true,
            preferredPayoutMethod,
            accountHolderName,
            demoAccountNumber,
            upiId
          });
        } catch (err) {
          console.error("Failed to setup demo earnings during registration", err);
        }
      }
      setIsSubmitting(false);
      navigate('/');
    } else {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Join us today and start sharing your world"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Two-column name row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Full Name
            </label>
            <Input 
              type="text" 
              placeholder="John Doe" 
              icon={User}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Username
            </label>
            <Input 
              type="text" 
              placeholder="johndoe" 
              icon={User}
              value={username}
              onChange={(e) => setUsername(e.target.value.trim().toLowerCase())}
              required 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address
          </label>
          <Input 
            type="email" 
            placeholder="you@example.com" 
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              minLength={8}
            />
            <button 
              type="button"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <p className="mt-1.5 text-xs text-gray-400">
            Must be at least 8 characters long.
          </p>
        </div>

        {/* Creator Earnings — Collapsible */}
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <button
            type="button"
            onClick={() => setSetupEarnings(!setupEarnings)}
            className="w-full flex items-center justify-between px-4 py-3 bg-gray-50/70 hover:bg-gray-100/70 transition-colors text-left"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-sm">
                <Sparkles size={14} />
              </div>
              <div>
                <span className="text-sm font-semibold text-gray-800">Creator Earnings</span>
                <span className="text-xs text-gray-400 ml-1.5">Optional</span>
              </div>
            </div>
            {setupEarnings 
              ? <ChevronUp size={18} className="text-gray-400" /> 
              : <ChevronDown size={18} className="text-gray-400" />
            }
          </button>

          {setupEarnings && (
            <div className="px-4 py-4 space-y-4 border-t border-gray-100 bg-white">
              <div className="bg-amber-50/80 border border-amber-200/60 p-3 rounded-lg text-xs text-amber-700 leading-relaxed">
                <strong>Demo Mode:</strong> No real money will ever be transferred. Use dummy account details for testing purposes.
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Payout Method</label>
                <select 
                  value={preferredPayoutMethod}
                  onChange={(e) => setPreferredPayoutMethod(e.target.value)}
                  className="w-full bg-gray-50/50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-[#FF9F1C]/20 focus:border-[#FF9F1C] block p-2.5 outline-none transition-all duration-200"
                >
                  <option value="upi">UPI</option>
                  <option value="bank">Bank Account</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Account Holder Name</label>
                <Input 
                  type="text" 
                  placeholder="Dummy Name" 
                  value={accountHolderName}
                  onChange={(e) => setAccountHolderName(e.target.value)}
                />
              </div>

              {preferredPayoutMethod === 'upi' ? (
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Demo UPI ID</label>
                  <Input 
                    type="text" 
                    placeholder="dummy@upi" 
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Demo Account Number</label>
                  <Input 
                    type="text" 
                    placeholder="123456789" 
                    value={demoAccountNumber}
                    onChange={(e) => setDemoAccountNumber(e.target.value)}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full text-base py-3 font-semibold shadow-md hover:shadow-lg transition-all duration-300"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              Creating Account...
            </span>
          ) : (
            'Create Account'
          )}
        </Button>

        <div className="text-center pb-2">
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
