import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import api from '../../../api/axios';
import { KeyRound, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { z } from 'zod';

const resetSchema = z.object({
  newPassword: z.string()
    .min(6, "Password must be at least 6 characters long.")
});

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';

  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // If no email, redirect to forgot password
  if (!email) {
    navigate('/forgot-password');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormErrors({});
    setError('');

    const validationResult = resetSchema.safeParse({ newPassword });
    if (!validationResult.success) {
      setFormErrors(validationResult.error.flatten().fieldErrors);
      return;
    }

    setLoading(true);
    
    try {
      const res = await api.post('/auth/reset-password', { email, otp, new_password: newPassword });
      if (res.data) {
        toast.success('Password reset successfully!');
        navigate('/login');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password. Please check your OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="glass-panel p-5 animate-float" style={{ maxWidth: '450px', width: '100%' }}>
        <div className="text-center mb-4">
          <div className="bg-success bg-opacity-10 text-success rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
            <KeyRound size={30} />
          </div>
          <h2 className="text-gradient">Reset Password</h2>
          <p className="text-muted">Enter the 6-digit OTP sent to {email}</p>
        </div>
        
        {error && <div className="alert alert-danger" style={{borderRadius: '12px'}}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-muted mb-1">OTP Code</label>
            <input 
              type="text" 
              className="form-control text-center" 
              style={{ borderRadius: '12px', padding: '12px', letterSpacing: '0.2em', fontSize: '1.2rem', fontWeight: 'bold' }}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0,6))}
              placeholder="000000"
              required 
            />
          </div>

          <div className="mb-4">
            <label className="form-label text-muted mb-1">New Password</label>
            <div className="position-relative">
              <input 
                type={showPassword ? "text" : "password"} 
                className={`form-control ${formErrors.newPassword ? 'is-invalid' : ''}`} 
                style={{ borderRadius: '12px', padding: '12px', paddingRight: '45px', backgroundImage: 'none' }}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                required 
              />
              <button 
                type="button" 
                className="btn position-absolute border-0" 
                style={{ right: '5px', top: '50%', transform: 'translateY(-50%)' }}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} className="text-muted" /> : <Eye size={20} className="text-muted" />}
              </button>
            </div>
            {formErrors.newPassword && <div className="text-danger mt-1" style={{fontSize: '0.875rem'}}>{formErrors.newPassword[0]}</div>}
          </div>
          
          <button type="submit" className="btn-premium w-100 mb-4" disabled={loading}>
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
        
        <div className="text-center">
          <Link to="/login" className="text-muted text-decoration-none d-flex align-items-center justify-content-center" style={{fontWeight: '500'}}>
            <ArrowLeft size={16} className="me-2" /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
