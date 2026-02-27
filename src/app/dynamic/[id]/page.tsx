'use client';

import { useParams } from 'next/navigation';
import styled from 'styled-components';

const DynamicContainer = styled.div`
  padding: 2rem;
  border: 2px solid #333;
  border-radius: 8px;
  margin: 2rem;
`;

const IDSpan = styled.span`
  font-weight: bold;
  color: #c2185b; /* Darker pink for better contrast */
`;

export default function DynamicPage() {
  const params = useParams();
  const id = params.id;

  return (
    <DynamicContainer>
      <h1>Dynamic Route</h1>
      <p>
        The dynamic ID from the URL is: <IDSpan>{id}</IDSpan>
      </p>
    </DynamicContainer>
  );
}
