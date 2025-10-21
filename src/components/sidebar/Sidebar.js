import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarContent}>
        <h2>This is Sidebar</h2>
      </div>
    </aside>
  );
};

export default Sidebar;
