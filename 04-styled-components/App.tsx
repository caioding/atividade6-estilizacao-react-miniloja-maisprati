import { useEffect, useState } from 'react';
import styled, { createGlobalStyle, ThemeProvider } from 'styled-components';
import { darkTheme, lightTheme } from './components/theme';
import Navbar from './components/Navbar';
import Skeleton from './components/Skeleton';
import { products } from './components/products';
import ProductCard from './components/ProductCard';

const GlobalStyle = createGlobalStyle`
  body {
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    font-family: 'Inter', Arial, sans-serif;
    margin: 0;
    padding: 0;
    min-height: 100vh;
    transition: background 200ms, color 200ms;
  }
`;

const ProductGrid = styled.main`
  display: grid;
  gap: 2rem;
  padding: 2rem;
  grid-template-columns: repeat(1, 1fr);
  @media (min-width: 481px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 769px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (min-width: 1025px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const App: React.FC = () => {
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem('theme', themeMode);
  }, [themeMode]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider theme={themeMode === 'dark' ? darkTheme : lightTheme}>
      <GlobalStyle />
      <div style={{ minHeight: '100vh' }}>
        <Navbar themeMode={themeMode} setThemeMode={setThemeMode} cartCount={2} />
        <ProductGrid>
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)
            : products.map((product) => <ProductCard key={product.id} product={product} />)}
        </ProductGrid>
      </div>
    </ThemeProvider>
  );
};

export default App;
