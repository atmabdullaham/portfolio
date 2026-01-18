import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';

/**
 * App Component
 * 
 * Main application component that sets up React Router configuration.
 * 
 * Routes:
 * - / : Main portfolio page with all sections
 * - /project/:projectId : Individual project detail page
 * 
 * Features:
 * - React Router for client-side navigation
 * - Smooth scroll behavior for anchor links
 * - Professional blackish theme
 * 
 * Requirements: 1.2, 8.3
 */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:projectId" element={<ProjectDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
