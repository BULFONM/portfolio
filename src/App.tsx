import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Accueil from './pages/Accueil';
import Apropos from './pages/Apropos';
import Realisations from './pages/Realisations';
import Veille from './pages/Veille';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/realisations" element={<Realisations />} />
        <Route path="/veille" element={<Veille />} />
      </Routes>
    </div>
  );
}

export default App;