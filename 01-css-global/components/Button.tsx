import React from 'react';

type Variant = 'solid' | 'outline' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ variant = 'solid', loading, children, ...props }) => {
  return (
    <button
      className={`btn btn--${variant}`}
      disabled={props.disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? '...' : children}
    </button>
  );
};

export default Button;
