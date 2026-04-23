import React from 'react';
import { BrowserRouter, Routes, Route, useSearchParams, useParams } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CreatePage from './pages/CreatePage';
import ViewerPage from './pages/ViewerPage';
import './index.css';

function RootController() {
  const [searchParams] = useSearchParams();
  const { slug } = useParams();
  
  // Create a combined searchParams that includes the name from the path if present
  const effectiveSearchParams = new URLSearchParams(searchParams);
  if (slug && slug.startsWith('name=')) {
    const guestName = slug.substring(5); // Remove 'name='
    if (guestName) {
      effectiveSearchParams.set('name', decodeURIComponent(guestName));
    }
  }
  
  // If there's a specific configuration in the URL, assume it's a shared link
  if (effectiveSearchParams.get('groom') || effectiveSearchParams.get('bride')) {
    return <ViewerPage searchParams={effectiveSearchParams} />;
  }
  
  return <HomePage />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootController />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/:slug" element={<RootController />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
