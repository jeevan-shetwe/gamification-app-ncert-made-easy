import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../api/axios';
import { ArrowLeft, CheckCircle, XCircle, Coins } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

// Mini-games placeholders
import QuizGame from '../components/QuizGame';
import MatchGame from '../components/MatchGame';
import DragDropGame from '../components/DragDropGame';

const GameEngine = () => {
  const { activityId } = useParams();
  const navigate = useNavigate();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Game states
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultData, setResultData] = useState(null); // { passed, xpGained, coinsGained }

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await api.get(`/student/activity/${activityId}`);
        if (res.data.success) {
          setActivity(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching activity:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchActivity();
  }, [activityId]);

  const handleGameEnd = async (score, timeTaken) => {
    setIsPlaying(false);
    
    // Submit result to backend
    try {
      const res = await api.post('/student/attempt', {
        activityId: activity.id,
        score,
        timeTaken
      });
      
      if (res.data.success) {
        setResultData(res.data.data);
        setShowResult(true);
        
        // Mark current activity as completed in UI state
        if (res.data.data.passed) {
          setActivity({ ...activity, completed: true });
        }
      }
    } catch (error) {
      console.error('Error submitting result:', error);
      toast.error('Failed to submit result');
    }
  };

  const handleNext = () => {
    navigate('/student'); // Go back to dashboard map
  };

  if (loading) {
    return (
      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="container py-5 text-center">
        <h2>Activity not found.</h2>
        <button className="btn btn-secondary mt-3" onClick={() => navigate('/student')}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <button className="btn btn-link text-muted  text-decoration-none mb-4 d-flex align-items-center" onClick={() => navigate('/student')}>
        <ArrowLeft size={18} className="me-2" /> Back to Map
      </button>

      {/* Main Game Card */}
      <div className="glass-panel p-0 overflow-hidden position-relative" style={{ minHeight: '600px' }}>
        
        {/* Progress Header */}
        <div className="p-3 border-bottom border-secondary d-flex justify-content-between align-items-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <h5 className="mb-0 text-gradient">{activity.title}</h5>
          <div>
            <span className={`badge rounded-pill mx-1 ${activity.completed ? 'bg-success' : 'bg-primary'}`}>
              {activity.activity_type.toString().toUpperCase()}
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-5 d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '500px' }}>
          
          {!isPlaying && !showResult && (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center w-100">
              <h2 className="mb-3">{activity.title}</h2>
              <div className="badge bg-primary fs-6 mb-4 px-3 py-2 text-capitalize">{activity.activity_type.toString().replace('_', ' ')}</div>
              
              <div className="d-flex justify-content-center gap-4 mb-5">
                <div className="text-center">
                  <div className="text-muted  small">Reward</div>
                  <div className="fs-4 text-warning fw-bold">{activity.xp_reward} XP</div>
                </div>
              </div>

              <button 
                className="btn-premium px-4 px-md-5 py-3 fs-5 mx-auto"
                style={{ whiteSpace: 'nowrap' }}
                onClick={() => setIsPlaying(true)}
              >
                Start Activity
              </button>
            </motion.div>
          )}

          {isPlaying && (
            <div className="w-100 h-100">
              {activity.activity_type.toString() === 'quiz' && <QuizGame activity={activity} onComplete={handleGameEnd} />}
              {activity.activity_type.toString() === 'match' && <MatchGame activity={activity} onComplete={handleGameEnd} />}
              {activity.activity_type.toString() === 'drag_drop' && <DragDropGame activity={activity} onComplete={handleGameEnd} />}
            </div>
          )}

          <AnimatePresence>
            {showResult && resultData && (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }} 
                animate={{ scale: 1, opacity: 1 }} 
                exit={{ scale: 0.8, opacity: 0 }}
                className="text-center"
              >
                {resultData.passed ? (
                  <>
                    <CheckCircle size={80} className="text-success mb-4 mx-auto" />
                    <h2 className="text-success mb-3">Excellent Work!</h2>
                    <div className="d-flex justify-content-center gap-4 mb-5">
                      <div className="glass-panel p-3 text-center">
                        <div className="text-muted  small">XP Gained</div>
                        <div className="fs-3 fw-bold text-gradient">+{resultData.xpGained} XP</div>
                      </div>
                      <div className="glass-panel p-3 text-center">
                        <div className="text-muted  small">Coins Found</div>
                        <div className="fs-3 fw-bold text-warning">+{resultData.coinsGained} <Coins size={20}/></div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <XCircle size={80} className="text-danger mb-4 mx-auto" />
                    <h2 className="text-danger mb-3">Keep Trying!</h2>
                    <p className="text-muted  mb-5">You didn't score enough to pass. Give it another shot.</p>
                  </>
                )}
                
                <div className="d-flex justify-content-center gap-3">
                  <button className="btn btn-outline-primary px-4 fw-bold" onClick={() => navigate('/student')}>
                    Return to Map
                  </button>
                  {activity.next_activity_id && resultData.passed && (
                    <button className="btn-premium px-5" onClick={() => {
                      setShowResult(false);
                      setIsPlaying(false);
                      navigate(`/games/activity/${activity.next_activity_id}`);
                    }}>
                      Next Activity
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
};

export default GameEngine;
