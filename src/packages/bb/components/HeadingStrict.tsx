'use client';

import type { ElementType } from 'react';
import styled from 'styled-components';
import { StyledTypography } from './StyledTypography';
import type { TypographyType } from '../stylings/typography';

export interface HeadingStrictProps {
  level: number;
  seoLevel?: number;
  className?: string;
  testId?: string;
}

/**
 * A stricter Heading component that ensures semantic levels match visual styles by default.
 * Refactored to a Styled Component to ensure proper inheritance and style precedence.
 */
export const HeadingStrict = styled(StyledTypography).attrs<HeadingStrictProps>(
  (props) => {
    const headingLevel = `h${props.level}`;
    return {
      tag: (props.seoLevel ? `h${props.seoLevel}` : headingLevel) as ElementType,
      tagStyle: headingLevel.toUpperCase() as TypographyType,
      testId: props.testId,
    };
  }
)``;
