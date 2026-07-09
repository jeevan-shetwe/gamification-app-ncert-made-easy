import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

const VerifyOTP = () => {
  const { verifyOTP } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate('/register');
    }
  }, [email, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await verifyOTP(email, otp);
      setSuccess('Email verified successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="glass-panel p-5 animate-float" style={{ maxWidth: '450px', width: '100%' }}>
        <div className="text-center mb-4">
          <div className="bg-warning bg-opacity-10 text-warning rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '60px', height: '60px' }}>
            <span className="fs-3 fw-bold">✓</span>
          </div>
          <h2 className="text-gradient">Verify Your Email</h2>
          <p className="text-muted">We sent a 6-digit OTP to <strong>{email}</strong></p>
          <div className="alert alert-warning py-2 mt-3 text-start shadow-sm" style={{ fontSize: '0.85rem', borderRadius: '10px' }}>
            <strong>Note:</strong> Please check your spam folder if you don't receive the OTP in your inbox.
          </div>
        </div>
        
        {error && <div className="alert alert-danger" style={{borderRadius: '12px'}}>{error}</div>}
        {success && <div className="alert alert-success" style={{borderRadius: '12px'}}>{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input 
              type="text" 
              className="form-control form-control-lg text-center" 
              style={{ borderRadius: '12px', padding: '12px', letterSpacing: '0.2em', fontSize: '1.2rem', fontWeight: 'bold' }}
              placeholder="000000"
              maxLength="6"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0,6))}
              required 
            />
          </div>
          <button type="submit" className="btn-premium w-100" disabled={loading}>
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyOTP;
