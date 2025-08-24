import React from 'react';
import styled, { css } from 'styled-components';

type Variant = 'solid' | 'outline' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
}

const buttonVariants = {
  solid: css`
    background: ${({ theme }) => theme.primary};
    color: #fff;
    border: 2px solid ${({ theme }) => theme.primary};
  `,
  outline: css`
    background: none;
    color: ${({ theme }) => theme.primary};
    border: 2px solid ${({ theme }) => theme.primary};
  `,
  ghost: css`
    background: none;
    color: ${({ theme }) => theme.primary};
    border: 2px solid transparent;
  `,
};

const StyledButton = styled.button<{ $variant: Variant }>`
  font-size: 1rem;
  font-weight: 600;
  border-radius: ${({ theme }) => theme.radius};
  padding: 0.5em 1em;
  min-width: 0;
  min-height: 0;
  height: 2.5em;
  line-height: 1.2;
  box-shadow: none;
  cursor: pointer;
  outline: none;
  transition: background 200ms, color 200ms, border 200ms, box-shadow 200ms, opacity 200ms;
  ${({ $variant }) => buttonVariants[$variant]}
  &:focus {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
  &:disabled,
  &[aria-busy='true'] {
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
  }
`;

const Button: React.FC<ButtonProps> = ({ variant = 'solid', loading, children, ...props }) => (
  <StyledButton $variant={variant} disabled={props.disabled || loading} aria-busy={loading} {...props}>
    {loading ? '...' : children}
  </StyledButton>
);

export default Button;
