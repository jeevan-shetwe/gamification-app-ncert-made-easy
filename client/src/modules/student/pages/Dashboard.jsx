import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../api/axios';
import { Trophy, Flame, Coins, PlayCircle, Star, ArrowLeft, Lock, Unlock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProfileSettings from '../../../components/common/ProfileSettings';
import { useLocation } from 'react-router-dom';
import Tools from '../components/Tools';
import Rewards from '../components/Rewards';
import { API_BASE_URL } from '../../../config';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const tab = searchParams.get('tab') || 'home';

  const [progress, setProgress] = useState({ xp: 0, coins: 0, streak: 0, longestStreak: 0 });
  const [subjects, setSubjects] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  // Drill-down state
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [topicActivities, setTopicActivities] = useState([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [progressRes, subjectsRes, leaderboardRes] = await Promise.all([
          api.get('/student/progress'),
          api.get('/student/subjects'),
          api.get('/student/leaderboard')
        ]);
        
        if (progressRes.data.success) {
          setProgress(progressRes.data.data);
        }
        if (subjectsRes.data.success) setSubjects(subjectsRes.data.data);
        if (leaderboardRes.data.success) setLeaderboard(leaderboardRes.data.data);
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const handleSubjectClick = (subject) => {
    setSelectedSubject(subject);
    setSelectedTopic(null);
  };

  const handleTopicClick = async (topic) => {
    setSelectedTopic(topic);
    setActivitiesLoading(true);
    try {
      const res = await api.get(`/student/topic/${topic.id}/activities`);
      if (res.data.success) {
        setTopicActivities(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching activities:', error);
    } finally {
      setActivitiesLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const fetchProgressData = async () => {
    try {
      const progressRes = await api.get('/student/progress');
      if (progressRes.data.success) {
        setProgress(progressRes.data.data);
      }
    } catch (error) {
      console.error('Error fetching progress', error);
    }
  };

  if (tab === 'profile') {
    return <ProfileSettings />;
  }
  
  if (tab === 'tools') {
    return <Tools />;
  }
  
  if (tab === 'rewards') {
    return <Rewards progress={progress} refreshProgress={fetchProgressData} />;
  }

  return (
    <div className="container py-5">
      {/* Top Stats Row */}
      <div className="row mb-5">
        <div className="col-md-4 mb-3">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-panel p-4 d-flex align-items-center justify-content-between">
            <div>
              <p className="text-muted  mb-1">Total XP</p>
              <h2 className="mb-0 text-gradient d-flex align-items-center">{progress.xp} <Star className="ms-2 text-warning" size={24} /></h2>
            </div>
          </motion.div>
        </div>
        <div className="col-md-4 mb-3">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="glass-panel p-4 d-flex align-items-center justify-content-between">
            <div>
              <p className="text-muted  mb-1">Coins Earned</p>
              <h2 className="mb-0 text-gradient d-flex align-items-center">{progress.coins} <Coins className="ms-2" style={{ color: '#fbbf24' }} size={24} /></h2>
            </div>
          </motion.div>
        </div>
        <div className="col-md-4 mb-3">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="glass-panel p-4 d-flex align-items-center justify-content-between">
            <div>
              <p className="text-muted  mb-1">Login Streak</p>
              <h2 className="mb-0 text-gradient d-flex align-items-center">{progress.streak} Days <Flame className="ms-2 text-danger" size={24} /></h2>
            </div>
          </motion.div>
        </div>
      </div>

      {/* My Badges Section */}
      <div className="mb-5">
        <h3 className="mb-3 d-flex align-items-center">
          <Trophy className="me-2 text-warning" /> My Badges
        </h3>
        <div className="glass-panel p-4">
          {progress.badges && progress.badges.length > 0 ? (
            <div className="d-flex flex-wrap gap-4">
              {progress.badges.map(badge => (
                <div key={badge.id} className="text-center">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2" style={{ width: '60px', height: '60px', border: '2px solid #3b82f6' }}>
                    {badge.icon ? (
                      <span className="fs-2">{badge.icon}</span>
                    ) : (
                      <Trophy className="text-primary" size={30} />
                    )}
                  </div>
                  <small className="fw-bold d-block">{badge.name}</small>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted mb-0 text-center">You haven't earned any badges yet. Complete activities or buy them in the Rewards store!</p>
          )}
        </div>
      </div>

      <div className="row">
        {/* Main Content Area */}
        <div className="col-lg-8">
          
          <AnimatePresence mode="wait">
            {!selectedSubject && (
              <motion.div key="subjects" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h3 className="mb-4">Your Subjects</h3>
                <div className="row">
                  {subjects.map(subject => (
                    <div key={subject.id} className="col-12 mb-4">
                      <div className="glass-panel p-4 cursor-pointer subject-card d-flex align-items-center" onClick={() => handleSubjectClick(subject)} style={{ cursor: 'pointer', transition: 'all 0.2s ease-in-out', minHeight: '140px' }} onMouseOver={e => {e.currentTarget.style.transform='scale(1.02)'; e.currentTarget.style.boxShadow='0 10px 25px rgba(0,0,0,0.1)'}} onMouseOut={e => {e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.boxShadow='none'}}>
                        <div className="me-4 flex-shrink-0">
                          <img src={subject.image ? `${API_BASE_URL}${subject.image}` : '/default.png'} alt={subject.title} width="90" height="90" style={{ objectFit: 'cover', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }} />
                        </div>
                        <div className="flex-grow-1">
                          <h4 className="mb-2 fw-bold text-dark">{subject.title}</h4>
                          <p className="text-muted small mb-3" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{subject.description}</p>
                          <div>
                            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill border border-primary border-opacity-25">{subject.topics?.length || 0} Chapters</span>
                          </div>
                        </div>
                        <div className="ms-3 text-muted">
                           <PlayCircle size={32} style={{ opacity: 0.5 }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {selectedSubject && !selectedTopic && (
              <motion.div key="topics" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <button className="btn btn-link text-muted  text-decoration-none mb-3 p-0 d-flex align-items-center" onClick={() => setSelectedSubject(null)}>
                  <ArrowLeft size={18} className="me-2" /> Back to Subjects
                </button>
                <h3 className="mb-4">{selectedSubject.title} Chapters</h3>
                <div className="row">
                  {selectedSubject.topics && selectedSubject.topics.map((topic, index) => (
                    <div key={topic.id} className="col-md-12 mb-4">
                      <div className="glass-panel p-4 d-flex align-items-center justify-content-between cursor-pointer border-0 shadow-sm" onClick={() => handleTopicClick(topic)} style={{ cursor: 'pointer', transition: 'all 0.3s ease', borderRadius: '16px' }} onMouseOver={e => {e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 10px 20px rgba(0,0,0,0.05)'}} onMouseOut={e => {e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'}}>
                        <div className="d-flex align-items-start w-100">
                          <div className="bg-primary bg-opacity-10 text-primary fw-bold rounded-circle d-flex align-items-center justify-content-center me-4 flex-shrink-0" style={{ width: '48px', height: '48px', fontSize: '1.1rem' }}>
                            {index + 1}
                          </div>
                          <div className="flex-grow-1 pe-3">
                            <h5 className="mb-2 fw-bold text-dark" style={{ lineHeight: '1.4' }}>{topic.title}</h5>
                            <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>{topic.description}</p>
                          </div>
                          <div className="align-self-center flex-shrink-0">
                            <PlayCircle size={28} className="text-primary opacity-50" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {selectedSubject && selectedTopic && (
              <motion.div key="activities" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <button className="btn btn-link text-muted  text-decoration-none mb-3 p-0 d-flex align-items-center" onClick={() => setSelectedTopic(null)}>
                  <ArrowLeft size={18} className="me-2" /> Back to Chapters
                </button>
                <h3 className="mb-4">{selectedTopic.title}</h3>
                
                {activitiesLoading ? (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status"></div>
                  </div>
                ) : (
                  <div className="activity-path d-flex flex-column align-items-center position-relative py-4">
                    {/* Path line background */}
                    <div className="position-absolute bg-secondary" style={{ width: '4px', height: '100%', left: '50%', transform: 'translateX(-50%)', opacity: 0.3, zIndex: 0 }}></div>
                    
                    {topicActivities.map((activity, index) => {
                      const isLocked = !activity.completed && index > 0 && topicActivities.slice(0, index).some(a => !a.completed);
                      
                      return (
                        <div key={activity.id} className={`glass-panel p-3 mb-4 text-center position-relative z-1 ${isLocked ? 'opacity-50' : ''}`} style={{ width: '80%', cursor: isLocked ? 'not-allowed' : 'pointer', border: activity.completed ? '2px solid #10b981' : (isLocked ? '1px solid rgba(255,255,255,0.1)' : '2px solid #3b82f6'), transition: 'transform 0.2s' }} onMouseOver={e => !isLocked && (e.currentTarget.style.transform='scale(1.02)')} onMouseOut={e => !isLocked && (e.currentTarget.style.transform='scale(1)')} onClick={() => !isLocked && navigate(`/games/activity/${activity.id}`)}>
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex flex-column align-items-start">
                              <span className="badge bg-secondary mb-2">Activity {index + 1}</span>
                              <h5 className="mb-0">{activity.title}</h5>
                            </div>
                            <div>
                              {activity.completed ? (
                                <div className="text-success d-flex align-items-center">
                                  <Unlock size={20} className="me-2" /> Completed
                                </div>
                              ) : isLocked ? (
                                <Lock size={24} className="text-muted" />
                              ) : (
                                <button className="btn btn-primary btn-sm rounded-pill px-3">Start</button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {topicActivities.length === 0 && <p className="text-center">No activities found.</p>}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Sidebar (Leaderboard) */}
        <div className="col-lg-4">
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-4 sticky-top position-relative mt-5 mt-lg-0" 
            style={{ 
              top: '20px', 
              boxShadow: '0 0 20px rgba(251, 191, 36, 0.15)',
              border: '1px solid rgba(251, 191, 36, 0.3)'
            }}
          >
            {/* Subtle animated glow behind the card */}
            <motion.div 
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="position-absolute top-0 start-0 w-100 h-100 rounded"
              style={{ background: 'linear-gradient(45deg, transparent, rgba(251, 191, 36, 0.05), transparent)', zIndex: -1 }}
            />
            
            <h4 className="mb-4 d-flex align-items-center">
              <Trophy className="me-2 text-warning" /> Leaderboard
            </h4>
            
            <div className="d-flex flex-column gap-3">
              {leaderboard.map((student, idx) => (
                <motion.div 
                  key={student.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (idx * 0.1) }}
                  className="d-flex align-items-center justify-content-between p-2 rounded" 
                  style={{ backgroundColor: idx === 0 ? 'rgba(251, 191, 36, 0.1)' : 'rgba(255,255,255,0.05)', transition: 'transform 0.2s' }}
                  onMouseOver={e => e.currentTarget.style.transform='translateX(5px)'}
                  onMouseOut={e => e.currentTarget.style.transform='translateX(0)'}
                >
                  <div className="d-flex align-items-center">
                    <span className="badge bg-secondary me-3" style={{ fontSize: '1rem', width: '30px' }}>#{idx + 1}</span>
                    <span className="fw-bold">{student.username || student.name}</span>
                  </div>
                  <span className="text-warning fw-bold">{student.xp} XP</span>
                </motion.div>
              ))}
              
              {leaderboard.length === 0 && (
                <p className="text-muted  text-center">No students on the leaderboard yet. Be the first!</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
