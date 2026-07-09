import React, { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, Camera, Save, AlertCircle, CheckCircle2, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../../../api/axios';
import { API_BASE_URL } from '../../../config';

const ProfileSettings = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    username: user?.username || '',
    phone: user?.phone || '',
  });
  
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(user?.avatar ? `${API_BASE_URL}${user.avatar}` : null);
  
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setStatus({ type: 'error', message: 'Image must be less than 5MB' });
        return;
      }
      setImageFile(file);
      
      // If the file has no extension/type, browsers won't preview it natively.
      // We can force it into an image blob to ensure the preview works.
      if (!file.type) {
        const reader = new FileReader();
        reader.onload = (e) => {
          // Force a jpeg data URL
          const result = e.target.result;
          const base64Data = result.split(',')[1];
          setImagePreview(`data:image/jpeg;base64,${base64Data}`);
        };
        reader.readAsDataURL(file);
      } else {
        setImagePreview(URL.createObjectURL(file));
      }
      
      setStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const data = new FormData();
      data.append('first_name', formData.first_name);
      data.append('last_name', formData.last_name);
      data.append('username', formData.username);
      data.append('phone', formData.phone);
      if (imageFile) {
        data.append('avatar', imageFile);
      }

      await updateProfile(data);
      setStatus({ type: 'success', message: 'Profile updated successfully!' });
    } catch (error) {
      setStatus({ type: 'error', message: error.response?.data?.message || 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 max-w-2xl mx-auto" style={{ maxWidth: '800px' }}>
      <div className="d-flex align-items-center mb-4">
        <User className="me-2 text-primary" size={28} />
        <h2 className="mb-0 fw-bold">Profile Settings</h2>
      </div>

      <div className="glass-panel p-4 p-md-5">
        
        {status.message && (
          <div className={`alert ${status.type === 'error' ? 'alert-danger' : 'alert-success'} d-flex align-items-center`} role="alert">
            {status.type === 'error' ? <AlertCircle className="me-2" size={20} /> : <CheckCircle2 className="me-2" size={20} />}
            <div>{status.message}</div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Avatar Section */}
          <div className="d-flex flex-column align-items-center mb-5">
            <div className="position-relative mb-3">
              <div 
                className="rounded-circle overflow-hidden bg-primary bg-opacity-10 d-flex align-items-center justify-content-center shadow-sm"
                style={{ width: '120px', height: '120px', border: '3px solid white' }}
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Profile" className="w-100 h-100 object-fit-cover" />
                ) : (
                  <span className="fw-bold text-primary display-4">
                    {user?.first_name?.[0]}{user?.last_name?.[0]}
                  </span>
                )}
              </div>
              
              <button 
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="btn btn-primary rounded-circle position-absolute bottom-0 end-0 shadow d-flex align-items-center justify-content-center p-0"
                style={{ width: '36px', height: '36px', transform: 'translate(10%, 10%)' }}
              >
                <Camera size={18} />
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                className="d-none" 
              />
            </div>
            <p className="text-muted small mb-0">Allowed: JPG, PNG, GIF. Max size 5MB.</p>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <label className="form-label text-muted small fw-semibold">First Name</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted border-end-0">
                  <User size={18} />
                </span>
                <input 
                  type="text" 
                  name="first_name"
                  className="form-control border-start-0 ps-0" 
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label text-muted small fw-semibold">Last Name</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted border-end-0">
                  <User size={18} />
                </span>
                <input 
                  type="text" 
                  name="last_name"
                  className="form-control border-start-0 ps-0" 
                  value={formData.last_name}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label text-muted small fw-semibold">Username</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted border-end-0">
                  @
                </span>
                <input 
                  type="text" 
                  name="username"
                  className="form-control border-start-0 ps-0" 
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label text-muted small fw-semibold">Phone Number</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted border-end-0">
                  <Phone size={18} />
                </span>
                <input 
                  type="tel" 
                  name="phone"
                  className="form-control border-start-0 ps-0" 
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div className="col-md-6">
              <label className="form-label text-muted small fw-semibold">Email Address (Read Only)</label>
              <div className="input-group">
                <span className="input-group-text bg-light text-muted border-end-0">
                  <Mail size={18} />
                </span>
                <input 
                  type="email" 
                  className="form-control bg-light border-start-0 ps-0 text-muted" 
                  value={user?.email || ''}
                  disabled
                  readOnly
                />
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-between mt-5">
            <button 
              type="button" 
              className="btn btn-outline-danger d-md-none d-flex align-items-center gap-2 px-4 py-2"
              onClick={handleLogout}
            >
              <LogOut size={18} /> Logout
            </button>
            <button 
              type="submit" 
              className="btn btn-premium d-flex align-items-center gap-2 px-4 py-2 ms-auto"
              disabled={loading}
            >
              {loading ? (
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              ) : (
                <Save size={18} />
              )}
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileSettings;
