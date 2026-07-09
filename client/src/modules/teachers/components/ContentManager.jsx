import React, { useState, useEffect } from 'react';
import api from '../../../api/axios';
import { Book, Folder, FileText, Plus, Edit2, Trash2, ChevronDown, ChevronRight, Settings, List } from 'lucide-react';
import ActivityContentEditor from './ActivityContentEditor';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../../config';

const ContentManager = () => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedSubjects, setExpandedSubjects] = useState({});
  const [expandedTopics, setExpandedTopics] = useState({});
  
  // Modals state
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'subject', 'topic', 'activity'
  const [modalMode, setModalMode] = useState('create'); // 'create', 'edit'
  const [formData, setFormData] = useState({});
  const [selectedActivityForContent, setSelectedActivityForContent] = useState(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const res = await api.get('/teacher/content');
      if (res.data.success) {
        setContent(res.data.data);
        // We no longer forcefully expand all subjects/topics on load.
        // The expandedSubjects and expandedTopics states will naturally persist 
        // across fetchContent calls, keeping the user's current view stable!
      }
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSubject = (id) => setExpandedSubjects(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleTopic = (id) => setExpandedTopics(prev => ({ ...prev, [id]: !prev[id] }));

  const openModal = (type, mode, item = null, parentId = null) => {
    setModalType(type);
    setModalMode(mode);
    if (mode === 'edit') {
      setFormData(item);
    } else {
      if (type === 'subject') setFormData({ title: '', description: '', image: '' });
      if (type === 'topic') setFormData({ title: '', description: '', subject_id: parentId, sort_order: 1 });
      if (type === 'activity') setFormData({ title: '', activity_type: 'quiz', topic_id: parentId, xp_reward: 50, coin_reward: 25 });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === 'subject') {
        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        
        if (formData.image instanceof File) {
          data.append('image', formData.image);
        } else if (typeof formData.image === 'string') {
          data.append('image', formData.image);
        }

        if (modalMode === 'create') {
          await api.post('/teacher/subjects', data);
        } else {
          await api.put(`/teacher/subjects/${formData.id}`, data);
        }
      } else {
        if (modalMode === 'create') {
          if (modalType === 'topic') await api.post('/teacher/topics', formData);
          if (modalType === 'activity') await api.post('/teacher/activities', formData);
        } else {
          if (modalType === 'topic') await api.put(`/teacher/topics/${formData.id}`, formData);
          if (modalType === 'activity') await api.put(`/teacher/activities/${formData.id}`, formData);
        }
      }
      
      toast.success(`${modalType.charAt(0).toUpperCase() + modalType.slice(1)} ${modalMode === 'create' ? 'created' : 'updated'} successfully!`);
      setShowModal(false);
      fetchContent();
    } catch (err) {
      toast.error('Error saving content: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (type, id) => {
    const result = await Swal.fire({
      title: `Delete ${type}?`,
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it!',
      customClass: {
        popup: 'glass-panel',
        title: 'text-main',
        htmlContainer: 'text-muted'
      },
      background: 'rgba(255, 255, 255, 0.9)'
    });

    if (!result.isConfirmed) return;

    try {
      await api.delete(`/teacher/${type}s/${id}`);
      toast.success(`${type} deleted successfully!`);
      fetchContent();
    } catch (err) {
      toast.error('Error deleting content: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) {
    return <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>;
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2><Settings className="me-2 text-primary" size={28} /> Content Manager</h2>
        <button className="btn btn-premium d-flex align-items-center gap-2" onClick={() => openModal('subject', 'create')}>
          <Plus size={18} /> New Subject
        </button>
      </div>

      <div className="glass-panel p-4">
        {content.length === 0 ? (
          <p className="text-center text-muted py-4">No content found. Start by creating a Subject.</p>
        ) : (
          <div className="accordion-custom">
            {content.map(subject => (
              <div key={`sub-${subject.id}`} className="mb-3">
                {/* Subject Row */}
                <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between p-3 rounded gap-3" style={{ backgroundColor: 'rgba(139, 92, 246, 0.05)', borderLeft: '4px solid var(--primary)' }}>
                  <div className="d-flex align-items-center gap-3 cursor-pointer w-100" onClick={() => toggleSubject(subject.id)} style={{ cursor: 'pointer' }}>
                    {expandedSubjects[subject.id] ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                    {subject.image ? (
                      <img src={`${API_BASE_URL}${subject.image}`} alt={subject.title} width="40" height="40" className="rounded object-fit-cover" />
                    ) : (
                      <Book size={20} className="text-primary" />
                    )}
                    <h5 className="mb-0 fw-bold">{subject.title}</h5>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => openModal('topic', 'create', null, subject.id)}><Plus size={14}/> Chapter</button>
                    <button className="btn btn-sm btn-light text-primary" onClick={() => openModal('subject', 'edit', subject)}><Edit2 size={16}/></button>
                    <button className="btn btn-sm btn-light text-danger" onClick={() => handleDelete('subject', subject.id)}><Trash2 size={16}/></button>
                  </div>
                </div>

                {/* Topics List */}
                {expandedSubjects[subject.id] && (
                  <div className="ms-4 mt-2 ps-3 border-start">
                    {(!subject.topics || subject.topics.length === 0) ? (
                      <p className="text-muted small py-2">No chapters found. Add one!</p>
                    ) : (
                      subject.topics.map(topic => (
                        <div key={`top-${topic.id}`} className="mb-2">
                          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between p-2 rounded gap-2" style={{ backgroundColor: 'white', border: '1px solid var(--border)' }}>
                            <div className="d-flex align-items-center gap-2 cursor-pointer w-100" onClick={() => toggleTopic(topic.id)} style={{ cursor: 'pointer' }}>
                              {expandedTopics[topic.id] ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                              <Folder size={18} className="text-secondary" />
                              <h6 className="mb-0">{topic.title}</h6>
                            </div>
                            <div className="d-flex gap-2">
                              <button className="btn btn-sm btn-outline-secondary" onClick={() => openModal('activity', 'create', null, topic.id)}><Plus size={14}/> Activity</button>
                              <button className="btn btn-sm btn-light text-secondary" onClick={() => openModal('topic', 'edit', topic)}><Edit2 size={14}/></button>
                              <button className="btn btn-sm btn-light text-danger" onClick={() => handleDelete('topic', topic.id)}><Trash2 size={14}/></button>
                            </div>
                          </div>

                          {/* Activities List */}
                          {expandedTopics[topic.id] && (
                            <div className="ms-4 mt-2 ps-3 border-start">
                              {(!topic.activities || topic.activities.length === 0) ? (
                                <p className="text-muted small py-1">No activities found. Add one!</p>
                              ) : (
                                topic.activities.map(act => (
                                  <div key={`act-${act.id}`} className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between p-2 rounded mb-1 gap-2" style={{ backgroundColor: '#f9fafb' }}>
                                    <div className="d-flex align-items-center gap-2 flex-wrap">
                                      <FileText size={16} className="text-muted" />
                                      <span className="small">{act.title}</span>
                                      <span className="badge bg-light text-dark border ms-2">{act.activity_type}</span>
                                      <span className="badge bg-warning text-dark ms-1">{act.xp_reward} XP</span>
                                    </div>
                                    <div className="d-flex gap-2">
                                      <button className="btn btn-sm btn-link p-0 text-primary me-2" onClick={() => setSelectedActivityForContent(act)} title="Manage Content"><List size={14}/></button>
                                      <button className="btn btn-sm btn-link p-0 text-secondary" onClick={() => openModal('activity', 'edit', act)}><Edit2 size={14}/></button>
                                      <button className="btn btn-sm btn-link p-0 text-danger" onClick={() => handleDelete('activity', act.id)}><Trash2 size={14}/></button>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal for CRUD */}
      {showModal && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '16px' }}>
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold text-main">
                  {modalMode === 'create' ? 'Create New' : 'Edit'} {modalType === 'subject' ? 'Subject' : modalType === 'topic' ? 'Chapter' : 'Activity'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label text-muted small">Title</label>
                    <input type="text" className="form-control" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required />
                  </div>
                  
                  {modalType !== 'activity' && (
                    <div className="mb-3">
                      <label className="form-label text-muted small">Description</label>
                      <textarea className="form-control" rows="2" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} required></textarea>
                    </div>
                  )}

                  {modalType === 'subject' && (
                    <div className="mb-3">
                      <label className="form-label text-muted small">Image Upload (Optional)</label>
                      <input 
                        type="file" 
                        className="form-control" 
                        onChange={e => {
                          if (e.target.files.length > 0) {
                            setFormData({...formData, image: e.target.files[0]});
                          }
                        }} 
                      />
                      {typeof formData.image === 'string' && formData.image && (
                        <div className="mt-2 small text-muted">
                          Current image: <a href={`${API_BASE_URL}${formData.image}`} target="_blank" rel="noreferrer">View</a>
                        </div>
                      )}
                    </div>
                  )}

                  {modalType === 'topic' && (
                    <div className="mb-3">
                      <label className="form-label text-muted small">Sort Order</label>
                      <input type="number" className="form-control" value={formData.sort_order || 1} onChange={e => setFormData({...formData, sort_order: parseInt(e.target.value)})} />
                    </div>
                  )}

                  {modalType === 'activity' && (
                    <>
                      <div className="mb-3">
                        <label className="form-label text-muted small">Activity Type</label>
                        <select className="form-select" value={formData.activity_type || 'quiz'} onChange={e => setFormData({...formData, activity_type: e.target.value})}>
                          <option value="quiz">Quiz</option>
                          <option value="match">Match the Following</option>
                          <option value="drag_drop">Drag and Drop</option>
                        </select>
                      </div>
                      <div className="row mb-3">
                        <div className="col">
                          <label className="form-label text-muted small">XP Reward</label>
                          <input type="number" className="form-control" value={formData.xp_reward || 50} onChange={e => setFormData({...formData, xp_reward: parseInt(e.target.value)})} />
                        </div>
                        <div className="col">
                          <label className="form-label text-muted small">Coin Reward</label>
                          <input type="number" className="form-control" value={formData.coin_reward || 25} onChange={e => setFormData({...formData, coin_reward: parseInt(e.target.value)})} />
                        </div>
                      </div>
                    </>
                  )}

                  <div className="d-flex justify-content-end gap-2 mt-4">
                    <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Cancel</button>
                    <button type="submit" className="btn btn-premium">{modalMode === 'create' ? 'Create' : 'Save Changes'}</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedActivityForContent && (
        <ActivityContentEditor 
          activity={selectedActivityForContent} 
          onClose={() => setSelectedActivityForContent(null)} 
        />
      )}
    </div>
  );
};

export default ContentManager;
