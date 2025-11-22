import React from 'react';
import { ActiveCardProvider } from './ActiveCardContext.jsx';
import { OrientationProvider } from './OrientationContext.jsx';

/**
 * HoloCardProvider - Wraps both ActiveCard and Orientation contexts
 * Use this provider to wrap your application or the section where you use HoloCards
 */
export function HoloCardProvider({ children }) {
  return (
    <ActiveCardProvider>
      <OrientationProvider>
        {children}
      </OrientationProvider>
    </ActiveCardProvider>
  );
}

