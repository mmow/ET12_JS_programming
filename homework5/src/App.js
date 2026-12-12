
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './components/home';
import About from './components/about';
import Paris from './components/Paris';
import London from './components/London';
import Tokyo from './components/Tokyo';
import NotFound from './components/notfound';
import Navbar from './components/navbar';

import './App.css';

function App() {
  return (
    <div className="App">

      {/* Website navigation */}
      <Navbar />

      {/* Website pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/paris" element={<Paris />} />
        <Route path="/london" element={<London />} />
        <Route path="/tokyo" element={<Tokyo />} />

        {/* Show error only for unknown URLs */}
        <Route path="*" element={<NotFound />} />
      </Routes>

    </div>
  );
}

export default App;
