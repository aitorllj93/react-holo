import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const OrientationContext = createContext();

function getRawOrientation(e) {
  if (!e) {
    return { alpha: 0, beta: 0, gamma: 0 };
  }
  return { alpha: e.alpha, beta: e.beta, gamma: e.gamma };
}

export function OrientationProvider({ children }) {
  const [firstReading, setFirstReading] = useState(true);
  const [baseOrientation, setBaseOrientation] = useState(getRawOrientation());
  const [orientation, setOrientation] = useState({
    absolute: { alpha: 0, beta: 0, gamma: 0 },
    relative: { alpha: 0, beta: 0, gamma: 0 }
  });

  const resetBaseOrientation = useCallback(() => {
    setFirstReading(true);
    setBaseOrientation(getRawOrientation());
  }, []);

  useEffect(() => {
    const handleOrientation = (e) => {
      if (firstReading) {
        setFirstReading(false);
        const base = getRawOrientation(e);
        setBaseOrientation(base);
      }

      const absolute = getRawOrientation(e);
      const relative = {
        alpha: absolute.alpha - baseOrientation.alpha,
        beta: absolute.beta - baseOrientation.beta,
        gamma: absolute.gamma - baseOrientation.gamma,
      };

      setOrientation({ absolute, relative });
    };

    window.addEventListener('deviceorientation', handleOrientation, true);

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [firstReading, baseOrientation]);

  return (
    <OrientationContext.Provider value={{ orientation, resetBaseOrientation }}>
      {children}
    </OrientationContext.Provider>
  );
}

export function useOrientation() {
  const context = useContext(OrientationContext);
  if (context === undefined) {
    throw new Error('useOrientation must be used within an OrientationProvider');
  }
  return context;
}

