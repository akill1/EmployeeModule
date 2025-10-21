import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '../../components/header/Header';
import Sidebar from '../../components/sidebar/Sidebar';
import EmployeeDashboard from '../new_employee_portal/EmployeeDashboard';
import NewEmployeeOnboarding from '../EmployeeOnBoarding-container/EmployeeOnBoardingContainer';
import styles from './Layout.module.css';

const Layout = () => {
  return (
    <Router>
      <div className={styles.layout}>
        <header className={styles.layoutHeader}>
          <Header />
        </header>
        <div className={styles.layoutBody}>
          <aside className={styles.layoutSidebar}>
            <Sidebar />
          </aside>
          <main className={styles.layoutMain}>
            <Routes>
              <Route path="/" element={<EmployeeDashboard />} />
              <Route path="/new-employee-onboarding/*" element={<NewEmployeeOnboarding />} />
              <Route path="/incomplete" element={<div>Incomplete Page</div>} />
              <Route path="/divisional-officer" element={<div>Divisional Officer Page</div>} />
              <Route path="/central-office" element={<div>Central Office Page</div>} />
              <Route path="/professional-skill-test" element={<div>Professional Skill Test Page</div>} />
              <Route path="/professional-skills-test-approval" element={<div>Professional Skills Test Approval Page</div>} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default Layout;
