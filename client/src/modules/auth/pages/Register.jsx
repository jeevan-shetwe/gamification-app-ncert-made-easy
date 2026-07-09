import React, { useState, useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { z } from 'zod';

const registerSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string()
    .min(6, "Password must be at least 6 characters long.")
});

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormErrors({});
    setError('');

    const validationResult = registerSchema.safeParse({ email: formData.email, password: formData.password });
    if (!validationResult.success) {
      setFormErrors(validationResult.error.flatten().fieldErrors);
      return;
    }

    setLoading(true);
    
    try {
      await register(formData);
      // Pass email via state to OTP verification screen
      navigate('/verify-otp', { state: { email: formData.email } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="card shadow-lg p-4" style={{ maxWidth: '500px', width: '100%', borderRadius: '15px' }}>
        <h2 className="text-center text-primary mb-4">Create an Account</h2>
        
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="row mb-3">
            <div className="col-12 col-sm-6 mb-3 mb-sm-0">
              <label className="form-label">First Name</label>
              <input type="text" name="first_name" className="form-control" value={formData.first_name} onChange={handleChange} placeholder="First Name" required />
            </div>
            <div className="col-12 col-sm-6">
              <label className="form-label">Last Name</label>
              <input type="text" name="last_name" className="form-control" value={formData.last_name} onChange={handleChange} placeholder="Last Name" />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input type="text" name="username" className="form-control" value={formData.username} onChange={handleChange} placeholder="Choose a unique username" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input type="email" name="email" className={`form-control ${formErrors.email ? 'is-invalid' : ''}`} value={formData.email} onChange={handleChange} placeholder="Enter your email" required />
            {formErrors.email && <div className="invalid-feedback">{formErrors.email[0]}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <div className="position-relative">
              <input 
                type={showPassword ? "text" : "password"} 
                name="password" 
                className={`form-control ${formErrors.password ? 'is-invalid' : ''}`} 
                style={{ paddingRight: '45px', backgroundImage: 'none' }}
                value={formData.password}
                onChange={handleChange} 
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
          </div>
          <div className="mb-4">
            <label className="form-label">I am a...</label>
            <select name="role" className="form-select" value={formData.role} onChange={handleChange}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          <button type="submit" className="btn btn-premium w-100" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        
        <div className="text-center mt-3">
          <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
