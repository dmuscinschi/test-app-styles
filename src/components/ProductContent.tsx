'use client';

import styled from 'styled-components';
// import { HeadingStrict as ProductHeading } from '@/packages/loupe/components/HeadingStrict';

const ProductWrapper = styled.article`
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ImagePlaceholder = styled.div`
  background: #2d2d2d;
  aspect-ratio: 1/1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-size: 1.2rem;
  color: #ffffff;
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export default function ProductContent({ id }: { id: string }) {
  return (
    <ProductWrapper>
      <ImagePlaceholder>Product Image Placeholder</ImagePlaceholder>
      <Details>
        {/* <ProductHeading level={1}>Product Details</ProductHeading>
        <ProductHeading level={4} className="mt-2">ID: {id}</ProductHeading> */}
        <p style={{ marginTop: '1rem', color: '#1a1a1a' }}>
          This is a dynamic product page for item <strong>#{id}</strong>. It demonstrates how
          dynamic routing works in Next.js with styled-components and our custom Heading component.
        </p>
        <button
          style={{
            marginTop: '2rem',
            padding: '10px 20px',
            backgroundColor: '#0056b3',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Add to Cart
        </button>
      </Details>
    </ProductWrapper>
  );
}
