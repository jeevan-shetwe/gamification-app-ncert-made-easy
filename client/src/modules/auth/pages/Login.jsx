import React, { useState, useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string()
    .min(6, "Password must be at least 6 characters long.")
});

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormErrors({});
    setError('');
    
    const validationResult = loginSchema.safeParse({ email, password });
    if (!validationResult.success) {
      setFormErrors(validationResult.error.flatten().fieldErrors);
      return;
    }

    setLoading(true);
    
    try {
      const user = await login(email, password);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to login';
      setError(errorMsg);
      if (err.response?.status === 403 && errorMsg.toLowerCase().includes('verify')) {
        setTimeout(() => {
          navigate('/verify-otp', { state: { email } });
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="glass-panel p-5 animate-float" style={{ maxWidth: '450px', width: '100%' }}>
        <div className="text-center mb-4">
          <h2 className="text-gradient">Welcome Back!</h2>
          <p className="text-muted">Ready to level up your learning?</p>
        </div>
        
        {error && <div className="alert alert-danger" style={{borderRadius: '12px'}}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label text-muted mb-1">Email address</label>
            <input 
              type="email" 
              className={`form-control ${formErrors.email ? 'is-invalid' : ''}`} 
              style={{ borderRadius: '12px', padding: '12px' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required 
            />
            {formErrors.email && <div className="invalid-feedback">{formErrors.email[0]}</div>}
          </div>
          <div className="mb-5">
            <label className="form-label text-muted mb-1">Password</label>
            <div className="position-relative">
              <input 
                type={showPassword ? "text" : "password"} 
                className={`form-control ${formErrors.password ? 'is-invalid' : ''}`} 
                style={{ borderRadius: '12px', padding: '12px', paddingRight: '45px', backgroundImage: 'none' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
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
            {formErrors.password && <div className="text-danger mt-1" style={{fontSize: '0.875rem'}}>{formErrors.password[0]}</div>}
            <div className="text-end mt-2">
              <Link to="/forgot-password" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }}>Forgot Password?</Link>
            </div>
          </div>
          <button type="submit" className="btn-premium w-100" disabled={loading}>
            {loading ? 'Logging in...' : 'Enter the Arena'}
          </button>
        </form>
        
        <div className="text-center mt-4">
          <p className="text-muted">Don't have an account? <Link to="/register" style={{color: 'var(--secondary)', textDecoration: 'none', fontWeight: '500'}}>Register here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
