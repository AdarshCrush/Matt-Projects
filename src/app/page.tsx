'use client';

import { useState, useEffect } from 'react';
import LoadingComponent from '../components/Loading';
import Home from '../components/home/home';

export default function Page() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app initialization or wait for Home component to be ready
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Adjust timing as needed

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <LoadingComponent
        onLoadingComplete={() => setIsLoading(false)}
        loadingDuration={2000}
      />
    );
  }

  return <Home />;
}