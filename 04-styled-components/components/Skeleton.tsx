import React from 'react';
import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;
const fade = keyframes`
  0% { opacity: 0.85; }
  100% { opacity: 1; }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.surface};
  border-radius: ${({ theme }) => theme.radius};
  box-shadow: ${({ theme }) => theme.shadow};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  min-width: 0;
  animation: ${fade} 1.2s infinite alternate;
`;
const SkeletonBox = styled.div<{ w?: string; h?: string }>`
  background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  border-radius: 6px;
  animation: ${shimmer} 1.2s infinite linear;
  width: ${({ w }) => w || '100%'};
  height: ${({ h }) => h || '1em'};
  margin: 0.5em 0;
`;

const Skeleton: React.FC = () => (
  <Card aria-busy="true" aria-label="Carregando produto">
    <SkeletonBox w="100%" h="180px" />
    <SkeletonBox w="80%" h="1.2em" />
    <SkeletonBox w="40%" h="1em" />
    <SkeletonBox w="60%" h="2.5em" />
  </Card>
);

export default Skeleton;
