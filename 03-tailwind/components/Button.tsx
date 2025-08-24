import React from 'react';

type Variant = 'solid' | 'outline' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const variantClasses = {
  solid: 'bg-primary text-white border-2 border-primary rounded-[var(--radius)] px-5 py-2 font-semibold min-w-[120px] min-h-[2.5em] transition-all focus:outline-2 focus:outline-primary disabled:opacity-60 disabled:pointer-events-none',
  outline: 'bg-transparent text-primary border-2 border-primary rounded-[var(--radius)] px-5 py-2 font-semibold min-w-[120px] min-h-[2.5em] transition-all focus:outline-2 focus:outline-primary disabled:opacity-60 disabled:pointer-events-none',
  ghost: 'bg-transparent text-primary border-2 border-transparent rounded-[var(--radius)] px-5 py-2 font-semibold min-w-[120px] min-h-[2.5em] transition-all focus:outline-2 focus:outline-primary disabled:opacity-60 disabled:pointer-events-none',
};

const Button: React.FC<ButtonProps> = ({ variant = 'solid', loading, children, ...props }) => {
  return (
    <button
      className={variantClasses[variant]}
      disabled={props.disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? '...' : children}
    </button>
  );
};

export default Button;
