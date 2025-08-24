import React from 'react';

interface NavbarProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ theme, setTheme, cartCount }) => {
  return (
    <nav className="navbar" aria-label="Barra de navegação">
      <div className="navbar__logo" tabIndex={0} aria-label="Logo da loja">MiniLoja</div>
      <button
        className="navbar__theme-toggle"
        aria-label={`Ativar modo ${theme === 'light' ? 'escuro' : 'claro'}`}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? '🌞' : '🌙'}
      </button>
      <div className="navbar__cart" aria-label="Carrinho de compras" tabIndex={0}>
        🛒<span className="navbar__cart-badge" aria-label={`${cartCount} itens no carrinho`}>{cartCount}</span>
      </div>
    </nav>
  );
};

export default Navbar;
