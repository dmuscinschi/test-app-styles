'use client';

import type { ElementType, ReactNode } from 'react';
import styled from 'styled-components';
import { StyledTypography } from './StyledTypography';
import type { TypographyType } from '@/stylings/typography';

export interface HeadingStrictProps {
  children: ReactNode;
  level: number;
  seoLevel?: number;
  className?: string;
  testId?: string;
}

/**
 * A stricter Heading component that ensures semantic levels match visual styles by default.
 * Refactored to a Styled Component by wrapping the logic in the styled() constructor.
 */
export const HeadingStrict = styled(({ level, seoLevel, children, ...props }: HeadingStrictProps) => {
  const headingLevel = `h${level}`;
  const tag = (seoLevel ? `h${seoLevel}` : headingLevel) as ElementType;
  const style = headingLevel.toUpperCase() as TypographyType;

  return (
    <StyledTypography tag={tag} tagStyle={style} {...props}>
      {children}
    </StyledTypography>
  );
})``;
