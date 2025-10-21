import React from 'react';
import styles from './EmployeeCardsGrid.module.css';
import EmployeeCard from '../../widgets/card_widget/EmployeeCard';

const EmployeeCardsGrid = () => {
  const cardData = [
    { title: "New Employee Onboarding", route: "/new-employee-onboarding" },
    { title: "Incomplete", status: "5 Open", route: "/incomplete" },
    { title: "Divisional Officer", route: "/divisional-officer"},
    { title: "Central Office", route: "/central-office"},
    { title: "Professional Skill Test", route: "/professional-skill-test" },
    { title: "Professional Skills Test Approval", route: "/professional-skills-test-approval" }
  ];

  return (
    <div className={styles.employeeCardsGrid}>
      {cardData.map((card, index) => (
        <EmployeeCard 
          key={index}
          title={card.title}
          status={card.status}
          route={card.route}
        />
      ))}
    </div>
  );
};

export default EmployeeCardsGrid;
