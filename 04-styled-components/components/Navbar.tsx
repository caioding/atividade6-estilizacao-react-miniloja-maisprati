import React from 'react';
import styled from 'styled-components';

interface NavbarProps {
  themeMode: 'light' | 'dark';
  setThemeMode: (theme: 'light' | 'dark') => void;
  cartCount: number;
}

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 10;
  background: ${({ theme }) => theme.surface};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 2rem;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  box-shadow: ${({ theme }) => theme.shadow};
  transition: background 200ms, box-shadow 200ms;
`;
const Logo = styled.div`
  font-weight: bold;
  font-size: 1.25rem;
  letter-spacing: 0.02em;
  outline: none;
  &:focus {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
`;
const ThemeToggle = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${({ theme }) => theme.primary};
  border-radius: 50%;
  padding: 0.25rem 0.5rem;
  transition: background 200ms;
  &:focus {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
    background: ${({ theme }) => theme.border};
  }
`;
const Cart = styled.div`
  position: relative;
  font-size: 1.5rem;
  cursor: pointer;
  outline: none;
  &:focus {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
`;
const CartBadge = styled.span`
  position: absolute;
  top: -0.5rem;
  right: -0.75rem;
  background: ${({ theme }) => theme.primary};
  color: #fff;
  font-size: 0.75rem;
  font-weight: bold;
  border-radius: 999px;
  padding: 0.1rem 0.5rem;
  min-width: 1.5em;
  text-align: center;
  box-shadow: 0 1px 4px rgba(0,0,0,0.12);
`;

const Navbar: React.FC<NavbarProps> = ({ themeMode, setThemeMode, cartCount }) => (
  <Nav aria-label="Barra de navegação">
    <Logo tabIndex={0} aria-label="Logo da loja">MiniLoja</Logo>
    <ThemeToggle
      aria-label={`Ativar modo ${themeMode === 'light' ? 'escuro' : 'claro'}`}
      onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}
    >
      {themeMode === 'light' ? '🌞' : '🌙'}
    </ThemeToggle>
    <Cart aria-label="Carrinho de compras" tabIndex={0}>
      🛒<CartBadge aria-label={`${cartCount} itens no carrinho`}>{cartCount}</CartBadge>
    </Cart>
  </Nav>
);

export default Navbar;
