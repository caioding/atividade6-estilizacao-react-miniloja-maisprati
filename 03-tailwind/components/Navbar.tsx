import React from 'react';

interface NavbarProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ theme, setTheme, cartCount }) => {
  return (
    <nav className="sticky top-0 z-10 bg-surface dark:bg-surface-dark flex items-center justify-between px-8 py-3 border-b border-border dark:border-border-dark shadow-card dark:shadow-cardDark transition-colors" aria-label="Barra de navegação">
      <div className="font-bold text-xl tracking-wide outline-none focus:outline-2 focus:outline-primary" tabIndex={0} aria-label="Logo da loja">MiniLoja</div>
      <button
        className="text-primary dark:text-primary-dark text-2xl rounded-full px-2 py-1 transition-colors focus:outline-2 focus:outline-primary focus:bg-border dark:focus:bg-border-dark"
        aria-label={`Ativar modo ${theme === 'light' ? 'escuro' : 'claro'}`}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? '🌞' : '🌙'}
      </button>
      <div className="relative text-2xl cursor-pointer outline-none focus:outline-2 focus:outline-primary" aria-label="Carrinho de compras" tabIndex={0}>
        🛒<span className="absolute -top-2 -right-3 bg-primary text-white text-xs font-bold rounded-full px-2 min-w-[1.5em] text-center shadow">{cartCount}</span>
      </div>
    </nav>
  );
};

export default Navbar;
