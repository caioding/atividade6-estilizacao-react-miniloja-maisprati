import React from 'react';
import styles from './Navbar.module.css';

interface NavbarProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ theme, setTheme, cartCount }) => {
  return (
    <nav className={styles.navbar} aria-label="Barra de navegação">
      <div className={styles.logo} tabIndex={0} aria-label="Logo da loja">MiniLoja</div>
      <button
        className={styles.themeToggle}
        aria-label={`Ativar modo ${theme === 'light' ? 'escuro' : 'claro'}`}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? '🌞' : '🌙'}
      </button>
      <div className={styles.cart} aria-label="Carrinho de compras" tabIndex={0}>
        🛒<span className={styles.cartBadge} aria-label={`${cartCount} itens no carrinho`}>{cartCount}</span>
      </div>
    </nav>
  );
};

export default Navbar;
