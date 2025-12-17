import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [colorIndex, setColorIndex] = useState(0);
  
 
  const colorClasses = ['one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  
  useEffect(() => {
    
    const interval = setInterval(() => {
      setColorIndex(prevIndex => (prevIndex + 1) % colorClasses.length);
    }, 1000);
    
   
    return () => clearInterval(interval);
  }, [colorClasses.length]);

  return (
    <div className={`color-container ${colorClasses[colorIndex]}`}>
    </div>
  );
}

export default App;