import React from 'react';
import { Link } from 'react-router-dom';
import styles from './EmployeeCard.module.css';
import exchangeIcon from '../../assets/JoinerPortalIcons/exchangeIcon.svg';

const EmployeeCard = ({ title, status, route }) => {
  return (
    <Link to={route} className={styles.cardLink}>
      <div className={styles.employeeCard}>
        <div className={styles.cardIcon}>
          <figure className={styles.iconFigure}>
            <img src={exchangeIcon} alt="Exchange Icon" className={styles.exchangeIcon} />
          </figure>
        </div>
        <div className={styles.cardContent}>
          <h4>{title}</h4>
        </div>
        {status && (
          <div className={styles.statusIndicator}>
            <div className={styles.statusDot}></div>
            <span className={styles.statusText}>{status}</span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default EmployeeCard;
