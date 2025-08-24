import React, { useState } from 'react';
import styled from 'styled-components';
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

const Card = styled.article`
  background: ${({ theme }) => theme.surface};
  border-radius: ${({ theme }) => theme.radius};
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  transition: box-shadow 200ms, border 200ms, background 200ms, transform 200ms;
  outline: none;
  min-width: 0;
  &:focus {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
  &:hover {
    box-shadow: 0 4px 24px 0 rgba(30,41,59,0.16);
    transform: translateY(-2px) scale(1.01);
  }
`;
const ImgWrapper = styled.div`
  position: relative;
  aspect-ratio: 1/1;
  width: 100%;
  background: ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.radius};
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: ${({ theme }) => theme.radius};
  transition: opacity 200ms;
`;
const Tag = styled.span<{ $promo?: boolean }>`
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: ${({ $promo, theme }) => $promo ? '#e11d48' : '#22c55e'};
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 6px;
  padding: 0.2rem 0.7rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.10);
  letter-spacing: 0.01em;
`;
const Title = styled.h2`
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1.3;
  max-height: 2.6em;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin: 0;
`;
const PriceRating = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;
const Price = styled.span`
  font-size: 1.1rem;
  font-weight: bold;
  color: ${({ theme }) => theme.primary};
`;
const Rating = styled.span`
  font-size: 1rem;
  color: ${({ theme }) => theme.accent};
  font-weight: 500;
`;

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [adding, setAdding] = useState(false);
  return (
    <Card tabIndex={0} aria-label={product.title}>
      <ImgWrapper>
        <Img
          src={product.image}
          alt={product.title}
          loading="lazy"
          width={400}
          height={400}
        />
        {product.tag && <Tag $promo={product.tag === 'Promo'}>{product.tag}</Tag>}
      </ImgWrapper>
      <Title title={product.title}>{product.title}</Title>
      <PriceRating>
        <Price>R$ {product.price.toFixed(2)}</Price>
        <Rating aria-label={`Nota ${product.rating}`}>★ {product.rating}</Rating>
      </PriceRating>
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
    </Card>
  );
};

export default ProductCard;
