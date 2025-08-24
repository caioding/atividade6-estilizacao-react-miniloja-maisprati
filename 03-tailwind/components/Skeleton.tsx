import React from 'react';

const Skeleton: React.FC = () => (
  <div className="bg-surface dark:bg-surface-dark rounded-[var(--radius)] shadow-card dark:shadow-cardDark border border-border dark:border-border-dark flex flex-col gap-4 p-4 min-w-0 animate-pulse" aria-busy="true" aria-label="Carregando produto">
    <div className="bg-gray-200 dark:bg-gray-700 w-full aspect-square rounded-md" />
    <div className="bg-gray-200 dark:bg-gray-700 w-4/5 h-5 rounded my-1" />
    <div className="bg-gray-200 dark:bg-gray-700 w-2/5 h-4 rounded my-1" />
    <div className="bg-gray-200 dark:bg-gray-700 w-3/5 h-10 rounded my-1" />
  </div>
);

export default Skeleton;
