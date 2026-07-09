import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const DragDropGame = ({ activity, onComplete }) => {
  // Parse sentence dynamically
  let sentence = [];
  let allWords = [];
  
  const questionData = activity?.questions?.[0];
  if (questionData && questionData.question) {
    const text = questionData.question;
    const parts = text.split(/(\[[^\]]+\])/g);
    let blankIdCounter = 1;
    
    parts.forEach(part => {
      if (part.startsWith('[') && part.endsWith(']')) {
        const answer = part.slice(1, -1);
        sentence.push({ type: 'blank', id: blankIdCounter++, answer });
        allWords.push(answer);
      } else if (part.length > 0) {
        sentence.push({ type: 'text', content: part });
      }
    });

    // Add distractors from options
    if (questionData.options) {
      questionData.options.forEach(opt => {
        if (opt.option_text) allWords.push(opt.option_text);
      });
    }
  } else {
    // Fallback if missing
    sentence = [
      { type: 'text', content: 'White light undergoes ' },
      { type: 'blank', id: 1, answer: 'Dispersion' },
      { type: 'text', content: ' when passing through a prism, splitting into a ' },
      { type: 'blank', id: 2, answer: 'Spectrum' },
      { type: 'text', content: ' of seven colors.' }
    ];
    allWords = ['Dispersion', 'Spectrum', 'Refraction', 'Reflection'];
  }

  const [availableWords, setAvailableWords] = useState([]);
  const [filledBlanks, setFilledBlanks] = useState({}); // { blankId: word }
  const [errorMsg, setErrorMsg] = useState("");
  const [draggedWord, setDraggedWord] = useState(null);

  useEffect(() => {
    // Shuffle words
    setAvailableWords([...allWords].sort(() => Math.random() - 0.5));
  }, []);

  const handleDragStart = (e, word) => {
    setDraggedWord(word);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, blankId, correctAnswer) => {
    e.preventDefault();
    if (!draggedWord) return;

    if (draggedWord === correctAnswer) {
      // Correct!
      setFilledBlanks(prev => ({ ...prev, [blankId]: draggedWord }));
      setAvailableWords(prev => prev.filter(w => w !== draggedWord));
      setErrorMsg("");

      // Check if all blanks filled
      const blanksCount = sentence.filter(p => p.type === 'blank').length;
      if (Object.keys(filledBlanks).length + 1 === blanksCount) {
        setTimeout(() => onComplete(activity.xp_reward || 100, 30), 1000);
      }
    } else {
      // Incorrect!
      setErrorMsg(`"${draggedWord}" is not the correct word for this blank!`);
    }
    setDraggedWord(null);
  };

  return (
    <div className="w-100 d-flex flex-column align-items-center">
      <h3 className="mb-4 text-center">Fill in the Blanks</h3>
      <p className="text-muted  mb-4 text-center">Drag the correct words from the bottom into the empty blanks.</p>

      {errorMsg && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="alert alert-danger py-2 px-4 mb-4">
          {errorMsg}
        </motion.div>
      )}

      {/* Sentence Area */}
      <div className="glass-panel p-3 p-md-5 text-center mb-5 w-100 w-md-75 position-relative" style={{ lineHeight: '3' }}>
        <h4 className="fw-light lh-lg d-inline-block fs-5 fs-md-4">
          {sentence.map((part, index) => {
            if (part.type === 'text') {
              return <span key={index}>{part.content}</span>;
            } else {
              const filledWord = filledBlanks[part.id];
              return (
                <span 
                  key={index} 
                  className={`d-inline-block mx-2 text-center rounded fw-bold ${filledWord ? 'bg-success text-white' : 'bg-light'}`}
                  style={{ 
                    minWidth: '120px', 
                    height: '40px',
                    lineHeight: '40px',
                    border: filledWord ? '2px solid #10b981' : '2px dashed rgba(255,255,255,0.4)',
                    verticalAlign: 'middle',
                    transition: 'all 0.3s'
                  }}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, part.id, part.answer)}
                >
                  {filledWord ? (
                    <span className="d-flex align-items-center justify-content-center w-100 h-100">
                      {filledWord} <Check size={16} className="ms-2" />
                    </span>
                  ) : (
                    <span className="text-muted small">Drop Here</span>
                  )}
                </span>
              );
            }
          })}
        </h4>
      </div>

      {/* Draggable Words Area */}
      <div className="d-flex flex-wrap justify-content-center gap-3 w-100 w-md-75 p-3 p-md-4 rounded" style={{ background: 'rgba(0,0,0,0.2)' }}>
        {availableWords.map((word, i) => (
          <motion.div 
            key={i}
            draggable
            onDragStart={(e) => handleDragStart(e, word)}
            onDragEnd={() => setDraggedWord(null)}
            whileHover={{ scale: 1.05 }}
            whileDrag={{ scale: 1.1, opacity: 0.8 }}
            className="glass-panel p-2 px-4 fw-bold cursor-grab"
            style={{ 
              cursor: 'grab', 
              border: '1px solid rgba(255,255,255,0.2)',
              backgroundColor: 'rgba(59, 130, 246, 0.2)'
            }}
          >
            {word}
          </motion.div>
        ))}
        {availableWords.length === 0 && (
          <div className="text-success fw-bold d-flex align-items-center">
            <Check size={24} className="me-2" /> All words placed correctly!
          </div>
        )}
      </div>
    </div>
  );
};

export default DragDropGame;
