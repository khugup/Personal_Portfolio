// src/components/AnalyticsTrackerGA4.jsx
import { useEffect } from 'react';
import { track } from '@vercel/analytics';

const AnalyticsTracker = () => {
  useEffect(() => {
    // Track initial page view
    track('pageview', { path: window.location.pathname });
  }, []);

  return null; // This component doesn't render anything
};

export default AnalyticsTracker;