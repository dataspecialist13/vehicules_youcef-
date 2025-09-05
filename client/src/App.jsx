import HomePage from './components/HomePage';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AuthPage from './components/AuthPage';
import AdminDashboard from './components/Dashboard';
import './App.css';
import ServicePage from './components/ServicePage';
import VehiclesPage from './components/VehiclesPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/vehicules" element={<VehiclesPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
