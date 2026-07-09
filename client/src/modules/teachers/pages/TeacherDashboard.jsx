import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../../../api/axios';
import ContentManager from '../components/ContentManager';
import ProfileSettings from '../../../components/common/ProfileSettings';
import { Users, GraduationCap, Coins, BookOpen, Activity, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const TeacherDashboard = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const tab = searchParams.get('tab') || 'home';

  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState({ chapters: 0, activities: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (tab === 'students') {
      fetchStudentsOnly();
    } else if (tab === 'home') {
      fetchDashboardData();
    }
  }, [tab]);

  const fetchStudentsOnly = async () => {
    try {
      setLoading(true);
      const res = await api.get('/teacher/students');
      if (res.data.success) {
        setStudents(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [studentsRes, contentRes] = await Promise.all([
        api.get('/teacher/students'),
        api.get('/teacher/content')
      ]);

      if (studentsRes.data.success) {
        setStudents(studentsRes.data.data);
      }

      if (contentRes.data.success) {
        const subjects = contentRes.data.data;
        let totalChapters = 0;
        let totalActivities = 0;

        subjects.forEach(subject => {
          if (subject.topics) {
            totalChapters += subject.topics.length;
            subject.topics.forEach(topic => {
              if (topic.activities) {
                totalActivities += topic.activities.length;
              }
            });
          }
        });

        setStats({ chapters: totalChapters, activities: totalActivities });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (tab === 'content') {
    return <ContentManager />;
  }

  if (tab === 'profile') {
    return <ProfileSettings />;
  }

  if (tab === 'home') {
    // Sort students by XP for leaderboard
    const leaderboard = [...students].sort((a, b) => b.xp - a.xp).slice(0, 10);

    return (
      <div className="container py-5">
        <h2 className="mb-4 text-dark fw-bold">Platform Overview</h2>
        
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        ) : (
          <>
            {/* Top Stats Row */}
            <div className="row mb-5">
              <div className="col-md-4 mb-3">
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-panel p-4 d-flex align-items-center justify-content-between h-100">
                  <div>
                    <p className="text-muted mb-1 fw-bold">Total Students</p>
                    <h2 className="mb-0 text-dark fw-bold">{students.length}</h2>
                  </div>
                  <div className="p-3 bg-primary bg-opacity-10 text-primary rounded-circle">
                    <Users size={32} />
                  </div>
                </motion.div>
              </div>
              <div className="col-md-4 mb-3">
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="glass-panel p-4 d-flex align-items-center justify-content-between h-100">
                  <div>
                    <p className="text-muted mb-1 fw-bold">Total Chapters</p>
                    <h2 className="mb-0 text-dark fw-bold">{stats.chapters}</h2>
                  </div>
                  <div className="p-3 bg-secondary bg-opacity-10 text-secondary rounded-circle">
                    <BookOpen size={32} />
                  </div>
                </motion.div>
              </div>
              <div className="col-md-4 mb-3">
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="glass-panel p-4 d-flex align-items-center justify-content-between h-100">
                  <div>
                    <p className="text-muted mb-1 fw-bold">Total Activities</p>
                    <h2 className="mb-0 text-dark fw-bold">{stats.activities}</h2>
                  </div>
                  <div className="p-3 bg-success bg-opacity-10 text-success rounded-circle">
                    <Activity size={32} />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Leaderboard Section */}
            <div className="row">
              <div className="col-lg-8 mx-auto">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="glass-panel p-4 position-relative" 
                  style={{ 
                    boxShadow: '0 0 20px rgba(251, 191, 36, 0.15)',
                    border: '1px solid rgba(251, 191, 36, 0.3)'
                  }}
                >
                  <h4 className="mb-4 d-flex align-items-center fw-bold">
                    <Trophy className="me-2 text-warning" /> Global Leaderboard (Top 10)
                  </h4>
                  
                  <div className="d-flex flex-column gap-3">
                    {leaderboard.map((student, idx) => (
                      <div 
                        key={student.id} 
                        className="d-flex align-items-center justify-content-between p-3 rounded" 
                        style={{ backgroundColor: idx === 0 ? 'rgba(251, 191, 36, 0.1)' : 'rgba(0,0,0,0.03)' }}
                      >
                        <div className="d-flex align-items-center">
                          <span className="badge bg-secondary me-3 d-flex align-items-center justify-content-center" style={{ width: '35px', height: '35px', fontSize: '1rem', borderRadius: '50%' }}>
                            #{idx + 1}
                          </span>
                          <div>
                            <span className="fw-bold d-block text-dark">{student.username || student.name}</span>
                            <span className="small text-muted">Level {student.level}</span>
                          </div>
                        </div>
                        <div className="text-end">
                          <span className="text-warning fw-bold fs-5 d-block">{student.xp} XP</span>
                          <span className="small text-muted d-flex align-items-center justify-content-end">{student.coins} <Coins size={12} className="ms-1"/></span>
                        </div>
                      </div>
                    ))}
                    
                    {leaderboard.length === 0 && (
                      <p className="text-muted text-center py-4">No students have joined yet.</p>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  // Otherwise show student roster (students tab)
  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2><Users className="me-2 text-primary" size={28} /> Student Roster</h2>
        <div className="badge bg-primary bg-opacity-10 text-primary px-3 py-2" style={{ fontSize: '1rem' }}>
          Total Students: {students.length}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : (
        <div className="row g-4">
          {students.map((student) => (
            <div key={student.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm hover-elevate glass-panel" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                <div className="card-body p-4 position-relative">
                  {/* Decorative background element */}
                  <div className="position-absolute top-0 end-0 p-3 opacity-25">
                    <GraduationCap size={40} className="text-primary" />
                  </div>
                  
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center fw-bold me-3" style={{ width: '50px', height: '50px', fontSize: '1.2rem' }}>
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <h5 className="mb-0 fw-bold">{student.name}</h5>
                      <small className="text-muted">{student.email}</small>
                    </div>
                  </div>
                  
                  <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
                    <div>
                      <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2">
                        Level {student.level}
                      </span>
                    </div>
                    <div className="d-flex gap-3">
                      <div className="d-flex align-items-center text-primary fw-bold">
                        {student.xp} <span className="small text-muted fw-normal ms-1">XP</span>
                      </div>
                      <div className="d-flex align-items-center text-warning fw-bold">
                        {student.coins} <Coins size={16} className="ms-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {students.length === 0 && (
            <div className="col-12 text-center py-5">
              <p className="text-muted">No students found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
