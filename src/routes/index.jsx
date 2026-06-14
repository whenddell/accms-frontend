import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from '../pages/Landing/Landing';
import SelectRole from '../pages/Auth/SelectRole';
import CORVerification from '../pages/Student/Verification/CORVerification';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth/select-role" element={<SelectRole />} />
        <Route path="/student/cor-verification" element={<CORVerification />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
