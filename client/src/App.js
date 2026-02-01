import React from 'react';
import DashboardPage from './pages/DashboardPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <h1>Restaurant Admin Dashboard</h1>
      </nav>
      <div className="container">
        <DashboardPage />
      </div>
    </div>
  );
}

export default App;


