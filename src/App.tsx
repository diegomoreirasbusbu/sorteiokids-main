import { useEffect, useState } from 'react';
import HomePage from './pages/HomePage';
import DisplayPage from './pages/DisplayPage';
import ControlPage from './pages/ControlPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/display') {
      setCurrentPage('display');
    } else if (path === '/control') {
      setCurrentPage('control');
    } else {
      setCurrentPage('home');
    }

    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/display') {
        setCurrentPage('display');
      } else if (path === '/control') {
        setCurrentPage('control');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (currentPage === 'display') {
    return <DisplayPage />;
  }

  if (currentPage === 'control') {
    return <ControlPage />;
  }

  return <HomePage />;
}

export default App;
