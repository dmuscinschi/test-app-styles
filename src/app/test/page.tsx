'use client';

import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f0f0f0;
`;

const Title = styled.h1`
  color: #0056b3; /* Darker blue for better contrast against #f0f0f0 */
  font-size: 3rem;
`;

export default function TestPage() {
  return (
    <Container>
      <Title>Test Route</Title>
      <p>This is the /test route using styled-components.</p>
    </Container>
  );
}
