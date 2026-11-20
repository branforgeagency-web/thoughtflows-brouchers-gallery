import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import BranchTour from './pages/BranchTour.jsx';
import Directions from './pages/Directions.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <HashRouter>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/branch-tour" element={<BranchTour />} />
      <Route path="/directions" element={<Directions />} />
      <Route path="*" element={<Landing />} />
    </Routes>
  </HashRouter>
);
