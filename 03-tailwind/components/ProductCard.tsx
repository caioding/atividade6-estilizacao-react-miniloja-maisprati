import React, { useState } from 'react';
import Button from './Button';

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
    <article className="bg-surface dark:bg-surface-dark rounded-[var(--radius)] shadow-card dark:shadow-cardDark border border-border dark:border-border-dark flex flex-col gap-4 p-4 transition-all outline-none min-w-0 focus:outline-2 focus:outline-primary hover:shadow-lg hover:-translate-y-0.5 hover:scale-[1.01]" tabIndex={0} aria-label={product.title}>
      <div className="relative aspect-square w-full bg-border dark:bg-border-dark rounded-[var(--radius)] overflow-hidden flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover rounded-[var(--radius)] transition-opacity"
          width={400}
          height={400}
        />
        {product.tag && (
          <span className={`absolute top-3 left-3 px-3 py-1 rounded-md text-white font-semibold text-sm shadow ${product.tag === 'Promo' ? 'bg-pink-600' : 'bg-green-500'}`}>{product.tag}</span>
        )}
      </div>
      <h2 className="text-base font-semibold leading-tight line-clamp-2" title={product.title}>{product.title}</h2>
      <div className="flex items-center justify-between gap-4">
        <span className="text-primary font-bold text-base">R$ {product.price.toFixed(2)}</span>
        <span className="text-accent font-medium text-base" aria-label={`Nota ${product.rating}`}>★ {product.rating}</span>
      </div>
      <Button
        variant="solid"
        loading={adding}
        disabled={adding}
        onClick={() => {
          setAdding(true);
          setTimeout(() => setAdding(false), 1000);
        }}
      >
        Adicionar
      </Button>
    </article>
  );
};

export default ProductCard;
