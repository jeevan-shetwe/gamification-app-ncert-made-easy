import React, { useState, useEffect } from 'react';
import api from '../../../api/axios';
import { Plus, Trash2, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

const ActivityContentEditor = ({ activity, onClose }) => {
  const [questions, setQuestions] = useState([]);
  const [distractorsText, setDistractorsText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, [activity.id]);

  const fetchContent = async () => {
    try {
      const res = await api.get(`/teacher/activities/${activity.id}/content`);
      if (res.data.success && res.data.data.length > 0) {
        setQuestions(res.data.data);
        if (activity.activity_type === 'drag_drop' && res.data.data[0]?.options) {
          setDistractorsText(res.data.data[0].options.map(o => o.option_text).join(', '));
        }
      } else {
        // Initialize based on type if empty
        if (activity.activity_type === 'quiz') {
          setQuestions([{ question: '', options: [{ option_text: '', is_correct: true }, { option_text: '', is_correct: false }, { option_text: '', is_correct: false }, { option_text: '', is_correct: false }] }]);
        } else if (activity.activity_type === 'match') {
          setQuestions([{ question: '', options: [{ option_text: '', is_correct: true }] }]);
        } else if (activity.activity_type === 'drag_drop') {
          setQuestions([{ question: 'The [Retina] acts as a screen...', options: [{ option_text: 'Cornea', is_correct: false }] }]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch content:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const finalQuestions = [...questions];
      if (activity.activity_type === 'drag_drop' && finalQuestions[0]) {
        finalQuestions[0].options = distractorsText
          .split(',')
          .map(w => ({ option_text: w.trim(), is_correct: false }))
          .filter(w => w.option_text);
      }

      await api.post(`/teacher/activities/${activity.id}/content`, { questions: finalQuestions });
      toast.success('Content saved successfully!');
      onClose();
    } catch (err) {
      toast.error('Error saving content');
    }
  };

  const updateQuiz = (qIndex, field, value) => {
    const newQ = [...questions];
    newQ[qIndex][field] = value;
    setQuestions(newQ);
  };

  const updateQuizOption = (qIndex, optIndex, value) => {
    const newQ = [...questions];
    newQ[qIndex].options[optIndex].option_text = value;
    setQuestions(newQ);
  };

  const setQuizCorrectOption = (qIndex, optIndex) => {
    const newQ = [...questions];
    newQ[qIndex].options.forEach((o, i) => o.is_correct = i === optIndex);
    setQuestions(newQ);
  };

  const addMatchPair = () => {
    setQuestions([...questions, { question: '', options: [{ option_text: '', is_correct: true }] }]);
  };

  const updateMatchPair = (index, isLeft, value) => {
    const newQ = [...questions];
    if (isLeft) {
      newQ[index].question = value;
    } else {
      newQ[index].options[0].option_text = value;
    }
    setQuestions(newQ);
  };

  const removeMatchPair = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateDragDropSentence = (value) => {
    const newQ = [...questions];
    if (!newQ[0]) newQ[0] = { question: '', options: [] };
    newQ[0].question = value;
    setQuestions(newQ);
  };

  const updateDragDropDistractors = (value) => {
    setDistractorsText(value);
  };

  return (
    <div className="modal" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050, position: 'fixed', top: 0, left: 0, width: '100%', height: '100%' }}>
      <div className="modal-dialog modal-lg m-0" style={{ width: '100%', maxWidth: '800px', padding: '20px' }}>
        <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '16px', maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}>
          <div className="modal-header border-0 pb-0 flex-shrink-0">
            <h5 className="modal-title fw-bold text-main">Edit {activity.activity_type} Content</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body" style={{ overflowY: 'auto', flex: '1 1 auto' }}>
            {loading ? <p className="text-center py-4">Loading...</p> : (
              <>
                {/* QUIZ UI */}
                {activity.activity_type === 'quiz' && (
                  <div>
                    <label className="form-label fw-bold">Question</label>
                    <input type="text" className="form-control mb-3" value={questions[0]?.question || ''} onChange={(e) => updateQuiz(0, 'question', e.target.value)} placeholder="e.g. What is the capital of France?" />
                    
                    <label className="form-label fw-bold">Options (Select the correct one)</label>
                    {questions[0]?.options.map((opt, i) => (
                      <div key={i} className="d-flex align-items-center gap-2 mb-2">
                        <input type="radio" name="quiz_correct" checked={opt.is_correct} onChange={() => setQuizCorrectOption(0, i)} />
                        <input type="text" className="form-control" value={opt.option_text || ''} onChange={(e) => updateQuizOption(0, i, e.target.value)} placeholder={`Option ${i + 1}`} />
                      </div>
                    ))}
                  </div>
                )}

                {/* MATCH UI */}
                {activity.activity_type === 'match' && (
                  <div>
                    <p className="text-muted small mb-3">Add pairs of related items. Left side will be matched with the Right side.</p>
                    {questions.map((pair, i) => (
                      <div key={i} className="d-flex align-items-center gap-3 mb-2">
                        <input type="text" className="form-control" value={pair.question || ''} onChange={(e) => updateMatchPair(i, true, e.target.value)} placeholder="Left Item (e.g. Apple)" />
                        <span>-</span>
                        <input type="text" className="form-control" value={pair.options[0]?.option_text || ''} onChange={(e) => updateMatchPair(i, false, e.target.value)} placeholder="Right Item (e.g. Fruit)" />
                        <button className="btn btn-sm btn-outline-danger" onClick={() => removeMatchPair(i)}><Trash2 size={16} /></button>
                      </div>
                    ))}
                    <button className="btn btn-sm btn-outline-primary mt-2" onClick={addMatchPair}><Plus size={16} /> Add Pair</button>
                  </div>
                )}

                {/* DRAG & DROP UI */}
                {activity.activity_type === 'drag_drop' && (
                  <div>
                    <label className="form-label fw-bold">Sentence with Blanks</label>
                    <p className="text-muted small mb-2">Wrap the words you want to be blanks in [brackets]. For example: "The [Sun] is a [Star]."</p>
                    <textarea className="form-control mb-3" rows="4" value={questions[0]?.question || ''} onChange={(e) => updateDragDropSentence(e.target.value)}></textarea>
                    
                    <label className="form-label fw-bold">Distractor Words (Optional)</label>
                    <p className="text-muted small mb-2">Comma separated wrong words to make it harder. e.g. Planet, Moon</p>
                    <input type="text" className="form-control" value={distractorsText} onChange={(e) => updateDragDropDistractors(e.target.value)} placeholder="Wrong words..." />
                  </div>
                )}
              </>
            )}
          </div>
          <div className="modal-footer border-0 bg-light rounded-bottom-4 flex-shrink-0">
            <button className="btn btn-light border" onClick={onClose}><X size={18} className="me-1"/> Cancel</button>
            <button className="btn btn-premium" onClick={handleSave}><Save size={18} className="me-1"/> Save Content</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityContentEditor;
