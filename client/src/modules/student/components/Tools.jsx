import React from 'react';
import { Wrench, BookOpen, PenTool, Hash, Calculator, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Tools = () => {
  const toolsList = [
    { id: 1, name: 'Flashcards Maker', desc: 'Create your own custom flashcards for quick revision.', icon: BookOpen, color: 'primary' },
    { id: 2, name: 'Math Solver', desc: 'Step-by-step solutions for complex equations.', icon: Calculator, color: 'success' },
    { id: 3, name: 'Pomodoro Timer', desc: 'Stay focused with timed study sessions and breaks.', icon: Clock, color: 'warning' },
    { id: 4, name: 'Drawing Board', desc: 'Sketch out ideas or solve geometry problems visually.', icon: PenTool, color: 'danger' },
    { id: 5, name: 'Formula Sheet', desc: 'Quick access to all important formulas across subjects.', icon: Hash, color: 'info' }
  ];

  return (
    <div className="container py-5">
      <div className="mb-5">
        <h2 className="mb-1 d-flex align-items-center fw-bold">
          <Wrench className="me-3 text-primary" size={32} /> Study Tools
        </h2>
        <p className="text-muted mb-0">Enhance your learning with these built-in utilities.</p>
      </div>

      <div className="row g-4">
        {toolsList.map((tool, index) => {
          const Icon = tool.icon;
          return (
            <div key={tool.id} className="col-md-6 col-lg-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ delay: index * 0.1 }}
                className="glass-panel p-4 h-100 d-flex flex-column align-items-center text-center cursor-pointer tool-card"
                style={{ cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onClick={() => toast.success(`Launching ${tool.name}... (Coming soon!)`, { icon: '🚀' })}
              >
                <div className={`bg-${tool.color} bg-opacity-10 text-${tool.color} p-4 rounded-circle mb-4`}>
                  <Icon size={40} />
                </div>
                <h4 className="fw-bold mb-2">{tool.name}</h4>
                <p className="text-muted small mb-0">{tool.desc}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Tools;
