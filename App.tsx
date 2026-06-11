// App.tsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AlleleSimulation from './AlleleSimulation';

function LandingPage() {
  return (
    <div style={{ 
      textAlign: 'center', 
      marginTop: '3rem',
      background: '#f8f9fa',
      color: '#2c3e50',
      padding: '2rem',
      borderRadius: '12px',
      maxWidth: '600px',
      margin: '3rem auto',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Science Simulations</h1>
      <p style={{ color: '#495057', fontSize: '1.1rem', marginBottom: '2rem' }}>
        Welcome! Explore interactive science simulations for learning and fun.
      </p>
      <Link to="/allele">
        <button style={{ 
          fontSize: '1.2rem', 
          padding: '0.8em 2em', 
          marginTop: '1rem',
          background: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}>
          Try Allele Genetics Simulation
        </button>
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/allele" element={<AlleleSimulation />} />
      </Routes>
    </Router>
  );
} 