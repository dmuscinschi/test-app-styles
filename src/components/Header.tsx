'use client';

import Link from 'next/link';
import styled from 'styled-components';

const Nav = styled.nav`
  display: flex;
  gap: 20px;
  padding: 20px;
  background-color: #333;
  color: white;
`;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: bold;
  padding: 4px 8px;
  border-radius: 4px;

  &:hover {
    text-decoration: underline;
    background-color: rgba(255, 255, 255, 0.1);
  }

  &:focus {
    outline: 2px solid white;
    outline-offset: 2px;
  }
`;

export default function Header() {
  return (
    <Nav>
      <StyledLink href="/">Home</StyledLink>
      <StyledLink href="/test">Test</StyledLink>
      <StyledLink href="/test-1">Test-1</StyledLink>
      <StyledLink href="/dynamic/123">Dynamic</StyledLink>
      <StyledLink href="/category/electronics">Category</StyledLink>
      <StyledLink href="/product/p-99">Product</StyledLink>
      <StyledLink href="/bug-report" style={{ color: '#ff4d4d' }}>Bug Report</StyledLink>
    </Nav>
  );
}
