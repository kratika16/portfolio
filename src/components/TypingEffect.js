import React, { useState, useEffect } from 'react';

const TypingEffect = () => {
  const restText = "I'm a Senior Frontend Engineer with 5+ years of experience building enterprise React.js and Next.js applications in financial services. I have led frontend development for multi-application digital-asset platforms, combining strong accessibility, performance and architecture expertise to deliver scalable, user-focused solutions.";
  const [displayedText, setDisplayedText] = useState('');
  const [showRest, setShowRest] = useState(false);
  const fullText = "Hello! I'm Kratika Yadav,";
  const interval = 200; // Interval in milliseconds
  const summaryDelay = 1000;

  useEffect(() => {
    let currentIndex = 0;
    const timer = setInterval(() => {
      setDisplayedText(fullText.slice(0, currentIndex + 1));
      currentIndex++;
      if (currentIndex === fullText.length) {
        clearInterval(timer);
        setTimeout(() => {
          setShowRest(true);
        }, summaryDelay);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);
  return (
    <div>
      <h1 className='text-2xl text-cyan-700  font-extrabold'>{displayedText}</h1>
      {showRest && (
        <p style={{ transition: 'opacity 2s', opacity: showRest ? 1 : 0 }}>
          {restText}
        </p>
      )}
    </div>
  );
};

export default TypingEffect;
