import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MatchGame = ({ activity, onComplete }) => {
  // Load pairs dynamically from activity questions
  let allPairs = [];
  if (activity && activity.questions && activity.questions.length > 0) {
    allPairs = activity.questions.map(q => ({
      left: q.question,
      right: q.options?.[0]?.option_text || ''
    }));
  } else {
    // Fallback if not configured
    allPairs = [
      { left: 'Ohm’s Law', right: 'V = IR' },
      { left: 'Power of a Lens', right: 'Dioptre' },
      { left: 'Probability of a Sure Event', right: '1' }
    ];
  }

  const [leftItems, setLeftItems] = useState([]);
  const [rightItems, setRightItems] = useState([]);
  
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // Shuffle items on mount
  useEffect(() => {
    const shuffle = (array) => {
      const newArr = [...array];
      for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
      }
      return newArr;
    };
    
    // Ensure both sides are shuffled thoroughly
    const newLeft = shuffle(allPairs.map(p => p.left));
    let newRight = shuffle(allPairs.map(p => p.right));
    
    // Prevent accidental direct alignment of any pair (makes it more fun to solve)
    let attempts = 0;
    while(attempts < 20 && newLeft.length > 1) {
      let hasAlignment = false;
      for(let i = 0; i < newLeft.length; i++) {
        const pair = allPairs.find(p => p.left === newLeft[i]);
        if (pair && pair.right === newRight[i]) {
           hasAlignment = true;
           break;
        }
      }
      if (!hasAlignment) break;
      newRight = shuffle(newRight);
      attempts++;
    }

    setLeftItems(newLeft);
    setRightItems(newRight);
  }, [activity]);

  const handleLeftClick = (item) => {
    if (matchedPairs.includes(item)) return; // Already matched
    setSelectedLeft(item === selectedLeft ? null : item);
    setErrorMsg("");
  };

  const handleRightClick = (rightItem) => {
    if (matchedPairs.includes(rightItem)) return; // Already matched
    if (!selectedLeft) {
      setErrorMsg("Select an item from the left first!");
      return;
    }

    // Check if it's a correct match
    const correctPair = allPairs.find(p => p.left === selectedLeft);
    if (correctPair && correctPair.right === rightItem) {
      // Match successful
      const newMatched = [...matchedPairs, selectedLeft, rightItem];
      setMatchedPairs(newMatched);
      setSelectedLeft(null);
      setErrorMsg("");

      if (newMatched.length === allPairs.length * 2) {
        // Game complete
        setTimeout(() => onComplete(activity.xp_reward || 100, 20), 1000);
      }
    } else {
      // Match failed
      setErrorMsg("Incorrect match! Try again.");
      setSelectedLeft(null);
    }
  };

  return (
    <div className="w-100 d-flex flex-column align-items-center">
      <h3 className="mb-4 text-center">Match the related concepts</h3>
      <p className="text-muted  mb-4 text-center">Click an item on the left, then click its matching pair on the right.</p>

      {errorMsg && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="alert alert-danger py-2 px-4 mb-4">
          {errorMsg}
        </motion.div>
      )}

      <div className="d-flex justify-content-center gap-2 gap-md-5 mb-5 w-100 position-relative px-2">
        {/* Left Column */}
        <div className="d-flex flex-column gap-3 w-50" style={{ maxWidth: '200px' }}>
          {leftItems.map((item, i) => {
            const isMatched = matchedPairs.includes(item);
            const isSelected = selectedLeft === item;
            
            return (
              <motion.div 
                key={i} 
                whileHover={!isMatched ? { scale: 1.05 } : {}}
                className={`p-3 text-center fw-bold rounded ${!isMatched && !isSelected ? 'glass-panel' : ''} ${isMatched ? 'bg-success text-white' : isSelected ? 'text-white' : ''}`}
                style={{ 
                  width: '100%', 
                  cursor: isMatched ? 'default' : 'pointer',
                  opacity: isMatched ? 0.6 : 1,
                  backgroundColor: isSelected ? '#a855f7' : '',
                  border: isSelected ? '2px solid #9333ea' : (isMatched ? '2px solid #10b981' : '1px solid rgba(255,255,255,0.1)')
                }} 
                onClick={() => handleLeftClick(item)}
              >
                {item}
              </motion.div>
            );
          })}
        </div>
        
        {/* Right Column */}
        <div className="d-flex flex-column gap-3 w-50" style={{ maxWidth: '200px' }}>
          {rightItems.map((item, i) => {
            const isMatched = matchedPairs.includes(item);
            
            return (
              <motion.div 
                key={i} 
                whileHover={!isMatched ? { scale: 1.05 } : {}}
                className={`p-3 text-center fw-bold rounded ${!isMatched ? 'glass-panel' : 'bg-success text-white'}`}
                style={{ 
                  width: '100%', 
                  cursor: isMatched ? 'default' : 'pointer',
                  opacity: isMatched ? 0.6 : 1,
                  border: isMatched ? '2px solid #10b981' : '1px solid rgba(255,255,255,0.1)'
                }} 
                onClick={() => handleRightClick(item)}
              >
                {item}
              </motion.div>
            );
          })}
        </div>
      </div>
      
      <div className="progress w-50 mx-auto mt-4" style={{ height: '10px' }}>
        <div className="progress-bar bg-success" role="progressbar" style={{ width: `${(matchedPairs.length / (allPairs.length * 2)) * 100}%` }}></div>
      </div>
    </div>
  );
};

export default MatchGame;
