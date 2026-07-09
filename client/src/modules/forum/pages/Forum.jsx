import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import api from '../../../api/axios';
import { API_BASE_URL } from '../../../config';
import { MessageSquare, Send, Plus, User, Clock, ChevronDown, ChevronUp, Users } from 'lucide-react';
import toast from 'react-hot-toast';

const Forum = () => {
  const { user } = useContext(AuthContext);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // New Question State
  const [showNewQ, setShowNewQ] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [posting, setPosting] = useState(false);

  // Reply State
  const [replyContent, setReplyContent] = useState({});
  const [replying, setReplying] = useState({});
  const [expandedQ, setExpandedQ] = useState({});

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await api.get('/forum/questions');
      if (res.data.success) {
        setQuestions(res.data.data);
      }
    } catch (err) {
      toast.error('Failed to load community questions');
    } finally {
      setLoading(false);
    }
  };

  const handlePostQuestion = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    
    setPosting(true);
    try {
      const res = await api.post('/forum/questions', { title: newTitle, content: newContent });
      if (res.data.success) {
        toast.success('Question posted successfully!');
        setNewTitle('');
        setNewContent('');
        setShowNewQ(false);
        fetchQuestions(); // Refresh list
      }
    } catch (err) {
      toast.error('Failed to post question');
    } finally {
      setPosting(false);
    }
  };

  const handlePostReply = async (questionId) => {
    const content = replyContent[questionId];
    if (!content || !content.trim()) return;

    setReplying(prev => ({ ...prev, [questionId]: true }));
    try {
      const res = await api.post(`/forum/questions/${questionId}/replies`, { content });
      if (res.data.success) {
        toast.success('Reply posted!');
        setReplyContent(prev => ({ ...prev, [questionId]: '' }));
        fetchQuestions(); // Refresh list to get new reply
      }
    } catch (err) {
      toast.error('Failed to post reply');
    } finally {
      setReplying(prev => ({ ...prev, [questionId]: false }));
    }
  };

  const toggleExpand = (id) => {
    setExpandedQ(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-gradient d-flex align-items-center fw-bold m-0">
            <Users size={32} className="me-2 text-primary" /> Community Q&A
          </h2>
          <p className="text-muted mt-2 mb-0">Ask questions, share knowledge, and help others learn.</p>
        </div>
        <button 
          className="btn-premium mt-3 mt-md-0 d-flex align-items-center px-4"
          onClick={() => setShowNewQ(!showNewQ)}
        >
          {showNewQ ? 'Cancel' : <><Plus size={20} className="me-2"/> Ask a Question</>}
        </button>
      </div>

      {/* New Question Form */}
      {showNewQ && (
        <div className="glass-panel p-4 mb-4 animate-float">
          <h4 className="fw-bold mb-3">What's on your mind?</h4>
          <form onSubmit={handlePostQuestion}>
            <div className="mb-3">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Question Title (e.g., How does photosynthesis work?)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
                style={{ borderRadius: '12px' }}
              />
            </div>
            <div className="mb-3">
              <textarea 
                className="form-control" 
                rows="4" 
                placeholder="Explain your question in detail..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                required
                style={{ borderRadius: '12px' }}
              ></textarea>
            </div>
            <div className="text-end">
              <button type="submit" className="btn-premium px-4" disabled={posting}>
                {posting ? 'Posting...' : <><Send size={18} className="me-2"/> Post Question</>}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Questions Feed */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Loading community discussions...</p>
        </div>
      ) : questions.length === 0 ? (
        <div className="glass-panel p-5 text-center">
          <MessageSquare size={48} className="text-muted mb-3" />
          <h4 className="text-muted">No questions asked yet.</h4>
          <p className="text-muted">Be the first to start a discussion!</p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {questions.map(q => (
            <div key={q.id} className="glass-panel p-0 overflow-hidden">
              {/* Question Header & Content */}
              <div className="p-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h4 className="fw-bold mb-0 text-main">{q.title}</h4>
                  <span className={`badge ${q.author?.role === 'teacher' ? 'bg-primary' : 'bg-success'}`}>
                    {q.author?.role === 'teacher' ? 'Educator' : 'Student'}
                  </span>
                </div>
                
                <p className="text-muted mb-3" style={{ whiteSpace: 'pre-wrap' }}>{q.content}</p>
                
                <div className="d-flex align-items-center justify-content-between small text-muted">
                  <div className="d-flex align-items-center mb-3">
                    <img src={q.author?.avatar ? `${API_BASE_URL}${q.author.avatar}` : '/default-avatar.png'} alt="author" className="rounded-circle me-2" width="30" height="30" style={{objectFit: 'cover'}} />
                    <span className="fw-bold me-3">@{q.author?.username || q.author?.first_name}</span>
                    <span className="text-muted small d-flex align-items-center"><Clock size={14} className="me-1" /> {formatDate(q.created_at)}</span>
                  </div>
                  <button 
                    className="btn btn-sm btn-light border-0 d-flex align-items-center bg-transparent text-primary"
                    onClick={() => toggleExpand(q.id)}
                  >
                    <MessageSquare size={16} className="me-1" /> {q.replies?.length || 0} Replies
                    {expandedQ[q.id] ? <ChevronUp size={16} className="ms-1"/> : <ChevronDown size={16} className="ms-1"/>}
                  </button>
                </div>
              </div>

              {/* Replies Section */}
              {expandedQ[q.id] && (
                <div className="bg-light p-4" style={{ backgroundColor: 'rgba(255,255,255,0.02) !important' }}>
                  {q.replies && q.replies.length > 0 ? (
                    <div className="mb-4 d-flex flex-column gap-3">
                      {q.replies.map(reply => (
                        <div key={reply.id} className="p-3 bg-white rounded shadow-sm border">
                          <div className="d-flex justify-content-between mb-2">
                            <div className="d-flex align-items-center small">
                              {reply.author?.avatar ? (
                                <img src={`${API_BASE_URL}${reply.author.avatar}`} alt="avatar" width="20" height="20" className="rounded-circle me-2 object-fit-cover" />
                              ) : (
                                <User size={14} className="me-1" />
                              )}
                              <div>
                                <span className="fw-bold text-dark">@{reply.author?.username || reply.author?.first_name}</span>
                                <span className="text-muted small ms-2">{formatDate(reply.created_at)}</span>
                              </div>
                              <span className={`badge ms-2 ${reply.author?.role === 'teacher' ? 'bg-primary' : 'bg-success'}`} style={{fontSize: '0.65rem'}}>
                                {reply.author?.role === 'teacher' ? 'Educator' : 'Student'}
                              </span>
                            </div>
                          </div>
                          <p className="mb-0 text-dark" style={{ whiteSpace: 'pre-wrap', fontSize: '0.95rem' }}>{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted text-center mb-4 small">No replies yet. Be the first to answer!</p>
                  )}

                  {/* Add Reply Input */}
                  <div className="d-flex gap-2">
                    <input 
                      type="text" 
                      className="form-control bg-white" 
                      placeholder="Write a reply..."
                      value={replyContent[q.id] || ''}
                      onChange={(e) => setReplyContent(prev => ({ ...prev, [q.id]: e.target.value }))}
                      onKeyPress={(e) => e.key === 'Enter' && handlePostReply(q.id)}
                      style={{ borderRadius: '20px' }}
                    />
                    <button 
                      className="btn btn-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{ width: '40px', height: '40px' }}
                      onClick={() => handlePostReply(q.id)}
                      disabled={replying[q.id]}
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Forum;
