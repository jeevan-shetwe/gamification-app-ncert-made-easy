import React from 'react';
import { User, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutMe = () => {
  const navigate = useNavigate();

  return (
    <div className="container py-5 max-w-2xl mx-auto" style={{ maxWidth: '800px' }}>
      <button className="btn btn-link text-muted text-decoration-none mb-4 p-0 d-flex align-items-center" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} className="me-2" /> Go Back
      </button>

      <div className="glass-panel p-5 text-center">
        <div className="d-flex justify-content-center mb-4">
          <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center border border-primary border-opacity-25" style={{ width: '120px', height: '120px' }}>
            <User size={60} className="text-primary" />
          </div>
        </div>

        <h1 className="fw-bold mb-2">Jeevan Shetwe</h1>
        <p className="text-muted fs-5 mb-5">Full Stack Developer & Creator of NCERT Made Easy</p>

        <div className="row justify-content-center gap-4">
          <div className="col-md-5">
            <a 
              href="https://www.linkedin.com/in/jeevan26/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-outline-primary w-100 py-3 d-flex align-items-center justify-content-center gap-3 rounded-pill"
              style={{ transition: 'all 0.3s ease' }}
              onMouseOver={e => {e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 10px 20px rgba(13,110,253,0.15)'}}
              onMouseOut={e => {e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'}}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              <span className="fw-bold fs-5">LinkedIn</span>
            </a>
          </div>
          <div className="col-md-5">
            <a 
              href="https://github.com/jeevan-shetwe" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-dark w-100 py-3 d-flex align-items-center justify-content-center gap-3 rounded-pill"
              style={{ transition: 'all 0.3s ease' }}
              onMouseOver={e => {e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 10px 20px rgba(33,37,41,0.2)'}}
              onMouseOut={e => {e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'}}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              <span className="fw-bold fs-5">GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
