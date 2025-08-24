import React, { useState } from 'react';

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
    <article className="product-card" tabIndex={0} aria-label={product.title}>
      <div className="product-card__img-wrapper">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="product-card__img"
          width={400}
          height={400}
        />
        {product.tag && <span className={`product-card__tag product-card__tag--${product.tag.toLowerCase()}`}>{product.tag}</span>}
      </div>
      <h2 className="product-card__title" title={product.title}>{product.title}</h2>
      <div className="product-card__price-rating">
        <span className="product-card__price">R$ {product.price.toFixed(2)}</span>
        <span className="product-card__rating" aria-label={`Nota ${product.rating}`}>★ {product.rating}</span>
      </div>
      <button
        className="btn btn--solid"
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
