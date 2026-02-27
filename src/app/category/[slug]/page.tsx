'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import styled from 'styled-components';
import { HeadingStrict } from '@/packages/bb/components/HeadingStrict';
import { SearchHeader } from '@/components/searchPageContent/searchHeader/searchHeader';

const Container = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
`;

const Content = styled.div`
  margin-top: 1rem;
  padding: 1.5rem;
  background: #f9f9f9;
  border-radius: 8px;
`;

const ProductLink = styled(Link)`
  display: inline-block;
  margin-top: 2rem;
  color: #0056b3;
  text-decoration: none;
  font-weight: 600;

  &:hover,
  &:focus {
    text-decoration: underline;
    color: #003d82;
  }
`;

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug;

  return (
    <Container>
      <SearchHeader />
      <Content>
        <HeadingStrict level={3}>Browsing: {slug}</HeadingStrict>
        <p>
          This is a dynamic category page. You are currently viewing items in the{' '}
          <strong>{slug}</strong> category.
        </p>

        <ProductLink href={`/product/${slug}-item-1`}>View Featured Product in {slug}</ProductLink>
      </Content>
    </Container>
  );
}
