import React from 'react';

const Skeleton: React.FC = () => (
  <div className="skeleton-card" aria-busy="true" aria-label="Carregando produto">
    <div className="skeleton skeleton-img" />
    <div className="skeleton skeleton-title" />
    <div className="skeleton skeleton-price" />
    <div className="skeleton skeleton-btn" />
  </div>
);

export default Skeleton;
