import React from 'react';
import styles from './ProgressBar.module.css';

export default function ProgressBar({ completed, total }) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.label}>Progress</span>
        <span className={styles.percentage}>{percentage}%</span>
      </div>
      <div className={styles.bar}>
        <div
          className={styles.fill}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label={`${percentage}% of tasks completed`}
        />
      </div>
      <div className={styles.stats}>
        <span className={styles.stat}>{completed} completed</span>
        <span className={styles.stat}>{total - completed} remaining</span>
      </div>
    </div>
  );
}
