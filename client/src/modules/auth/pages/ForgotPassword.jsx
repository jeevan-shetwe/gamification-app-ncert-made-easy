import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../../api/axios';
import { Mail, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await api.post('/auth/forgot-password', { email });
      if (res.data) {
        toast.success('OTP sent to your email!');
        navigate('/reset-password', { state: { email } });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please check your email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="glass-panel p-5 animate-float" style={{ maxWidth: '450px', width: '100%' }}>
        <div className="text-center mb-4">
          <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
            <Mail size={30} />
          </div>
          <h2 className="text-gradient">Forgot Password?</h2>
          <p className="text-muted">Enter your email and we'll send you an OTP to reset your password.</p>
        </div>
        
        {error && <div className="alert alert-danger" style={{borderRadius: '12px'}}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label text-muted mb-1">Email address</label>
            <input 
              type="email" 
              className="form-control" 
              style={{ borderRadius: '12px', padding: '12px' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required 
            />
          </div>
          
          <button type="submit" className="btn-premium w-100 mb-4" disabled={loading}>
            {loading ? 'Sending OTP...' : 'Send OTP'}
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

export default ForgotPassword;
