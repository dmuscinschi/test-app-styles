'use client';

import React, { ReactNode, ReactElement, ElementType } from 'react';
import { StyledTypography } from './ProductStyledTypography';
import { TypographyType } from '@/stylings/typography';

export interface HeadingStrictProps {
  children: ReactNode;
  level: number;
  seoLevel?: number;
  className?: string;
  testId?: string;
}

export function HeadingStrict({
  className = '',
  children,
  level,
  seoLevel,
  testId,
}: HeadingStrictProps): ReactElement {
  const headingLevel = `h${level}`;
  const tag = (seoLevel ? `h${seoLevel}` : headingLevel) as ElementType;
  const style = headingLevel.toUpperCase() as TypographyType;

  return (
    <StyledTypography tag={tag} tagStyle={style} className={className} testId={testId}>
      {children}
    </StyledTypography>
  );
}
