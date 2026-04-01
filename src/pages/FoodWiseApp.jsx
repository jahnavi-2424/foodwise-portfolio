import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './Home.jsx';
import Profile from './Profile.jsx';
import Tracker from './Tracker.jsx';
import Dashboard from './Dashboard.jsx';
import NotFound from './NotFound.jsx';

const FoodWiseApp = ({ showToast }) => {
  return (
    <Routes>
      <Route path="" element={<Home />} />
      <Route path="profile" element={<Profile showToast={showToast} />} />
      <Route path="tracker" element={<Tracker showToast={showToast} />} />
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/foodwise" replace />} />
    </Routes>
  );
};

export default FoodWiseApp;
