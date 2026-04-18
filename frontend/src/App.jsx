import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import AlumniDashboard from './components/AlumniDashboard';
import CommunityFeed from './components/CommunityFeed';
import JobBoard from './components/JobBoard';
import Profile from './components/profile';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mx-auto mt-6">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/alumni-admin" element={<AlumniDashboard />} />
          <Route path="/feed" element={<CommunityFeed />} />
          <Route path="/jobs" element={<JobBoard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;