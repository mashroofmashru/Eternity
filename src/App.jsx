import React from 'react';
import { BrowserRouter, Routes, Route, useSearchParams } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import ViewerPage from './pages/ViewerPage';
import './index.css';

function RootController() {
  const [searchParams] = useSearchParams();
  
  // If there's a specific configuration in the URL, assume it's a shared link
  if (searchParams.get('groom') || searchParams.get('bride')) {
    return <ViewerPage searchParams={searchParams} />;
  }
  
  return <HomePage />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootController />} />
        <Route path="/create" element={<CreatePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
