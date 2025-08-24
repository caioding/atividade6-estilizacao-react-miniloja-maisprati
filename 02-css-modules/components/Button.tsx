import React from 'react';
import styles from './Button.module.css';

type Variant = 'solid' | 'outline' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ variant = 'solid', loading, children, ...props }) => {
  return (
    <button
      className={styles[variant]}
      disabled={props.disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? '...' : children}
    </button>
  );
};

export default Button;
