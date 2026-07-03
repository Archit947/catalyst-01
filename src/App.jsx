import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SolutionsPage from './pages/SolutionsPage';
import SectorsPage from './pages/SectorsPage';
import FoodServicesPage from './pages/solutions/FoodServicesPage';
import FacilitiesPage from './pages/solutions/FacilitiesPage';
import InfrastructurePage from './pages/solutions/InfrastructurePage';
import HealthcarePage from './pages/solutions/HealthcarePage';
import WorkforcePage from './pages/solutions/WorkforcePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="page-wrapper">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/sectors" element={<SectorsPage />} />
        <Route path="/solutions/food-services" element={<FoodServicesPage />} />
        <Route path="/solutions/facilities" element={<FacilitiesPage />} />
        <Route path="/solutions/infrastructure" element={<InfrastructurePage />} />
        <Route path="/solutions/healthcare" element={<HealthcarePage />} />
        <Route path="/solutions/workforce" element={<WorkforcePage />} />
      </Routes>
    </div>
  );
}
