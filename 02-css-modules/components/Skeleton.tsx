import React from 'react';
import styles from './Skeleton.module.css';

const Skeleton: React.FC = () => (
  <div className={styles.skeletonCard} aria-busy="true" aria-label="Carregando produto">
    <div className={styles.skeletonImg} />
    <div className={styles.skeletonTitle} />
    <div className={styles.skeletonPrice} />
    <div className={styles.skeletonBtn} />
  </div>
);

export default Skeleton;
