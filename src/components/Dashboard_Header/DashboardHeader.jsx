import React from 'react';
import styles from './DashboardHeader.module.css';
import joinersPortal from '../../assets/JoinerPortalIcons/joinersPortal.svg';

const DashboardHeader = () => {
  return (
    <div className={styles.dashboardHeader}>
      <div className={styles.portalContainer}>
        <div className={styles.iconContainer}>
          <figure className={styles.iconFigure}>
            <img src={joinersPortal} alt="Group Icon" className={styles.groupIcon} />
          </figure>
        </div>
        <div className={styles.textContainer}>
          <figure className={styles.textFigure}>
            <h3>New Joiners Portal</h3>
          </figure>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
