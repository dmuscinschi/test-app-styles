'use client';

import { useParams } from 'next/navigation';
import styled from 'styled-components';
import { HeadingStrict as ProductHeading } from '@/components/ProductHeading';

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
  background: #2d2d2d; /* Dark background */
  aspect-ratio: 1/1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  font-size: 1.2rem;
  color: #ffffff; /* White text for contrast */
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

import dynamic from 'next/dynamic';

// const DynamicProductContent = dynamic(() => import('@/components/ProductContent'), {
//   ssr: false,
// });

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;

  return <div>Hello world</div>;

  // return <DynamicProductContent id={id} />;
}
