import React, { useState } from 'react';

const QuizGame = ({ activity, onComplete }) => {
  const [selected, setSelected] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Extract from activity data, fallback to defaults if not set up
  const questionData = activity?.questions?.[0];
  let question = questionData?.question || "What is the SI unit of electric current?";
  
  let options = [];
  let correctAnswer = null;

  if (questionData && questionData.options) {
    options = questionData.options
      .map(o => o.option_text)
      .filter(text => text && text.trim() !== '');
      
    const correctOpt = questionData.options.find(o => o.is_correct);
    if (correctOpt) {
      correctAnswer = correctOpt.option_text;
    }
  } else {
    // Fallback if missing
    options = ['Volt', 'Ampere', 'Ohm', 'Watt'];
    correctAnswer = 'Ampere';
  }

  const handleSubmit = () => {
    if (selected === correctAnswer) {
      setErrorMsg('');
      onComplete(100, 15);
    } else {
      setErrorMsg('Incorrect! Please try again.');
    }
  };

  return (
    <div className="w-100 d-flex flex-column align-items-center">
      <h3 className="mb-4">{question}</h3>
      {errorMsg && (
        <div className="alert alert-danger py-2 px-4 mb-4">
          {errorMsg}
        </div>
      )}
      <div className="d-flex flex-column gap-3 w-50 mx-auto mb-5">
        {options.map((opt, i) => (
          <button 
            key={i}
            className={`btn p-3 text-start rounded ${selected === opt ? 'btn-primary' : 'btn-outline-secondary text-muted'}`}
            style={{ backgroundColor: selected === opt ? 'var(--primary)' : 'rgba(255,255,255,0.05)' }}
            onClick={() => setSelected(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
      <button className="btn-premium px-5" disabled={!selected} onClick={handleSubmit}>Submit Answer</button>
    </div>
  );
};

export default QuizGame;
