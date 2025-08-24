import React, { useState } from 'react';
import styles from './ProductCard.module.css';

interface Product {
  id: number;
  title: string;
  price: number;
  rating: number;
  tag: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [adding, setAdding] = useState(false);
  return (
    <article className={styles.productCard} tabIndex={0} aria-label={product.title}>
      <div className={styles.imgWrapper}>
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className={styles.img}
          width={400}
          height={400}
        />
        {product.tag && <span className={styles[`tag${product.tag}`]}>{product.tag}</span>}
      </div>
      <h2 className={styles.title} title={product.title}>{product.title}</h2>
      <div className={styles.priceRating}>
        <span className={styles.price}>R$ {product.price.toFixed(2)}</span>
        <span className={styles.rating} aria-label={`Nota ${product.rating}`}>★ {product.rating}</span>
      </div>
      <button
        className={styles.solidBtn}
        disabled={adding}
        aria-busy={adding}
        onClick={() => {
          setAdding(true);
          setTimeout(() => setAdding(false), 1000);
        }}
      >
        {adding ? 'Adicionando...' : 'Adicionar'}
      </button>
    </article>
  );
};

export default ProductCard;
