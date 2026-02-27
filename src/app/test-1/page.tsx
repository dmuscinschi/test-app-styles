'use client';

import styled from 'styled-components';

const Wrapper = styled.section`
  padding: 4rem;
  background: papayawhip;
`;

const Header = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  color: #9d174d; /* Darker palevioletred for better contrast */
`;

export default function Test1Page() {
  return (
    <Wrapper>
      <Header>Test-1 Route</Header>
      <p style={{ textAlign: 'center' }}>Another route with different styles.</p>
    </Wrapper>
  );
}
