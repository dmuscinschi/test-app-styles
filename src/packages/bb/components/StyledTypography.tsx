'use client';

import type { AriaRole, ElementType, ReactNode } from 'react';
import type { Interpolation } from 'styled-components';
import styled from 'styled-components';
import type { TypographyType } from '../stylings/typography';
import { typography } from '../stylings/typography';
import type { CSSColorPartialProps } from '../../../components/amplience/partials';
import { getTextColor } from '../../../components/amplience/partials';
import type { CssTextTransformPartialProps } from '../../../components/amplience/partials/textTransform';
import { cssTextTransformPartial } from '../../../components/amplience/partials/textTransform';

const flattenedTypography = (Object.keys(typography) as Array<keyof typeof typography>).reduce(
  (accumulator, key) => ({
    ...accumulator,
    ...typography[key],
  }),
  {} as Record<TypographyType, Interpolation<object>>
);

export type StyledTypographyProps = {
  tag?: ElementType;
  tagStyle?: TypographyType;
  role?: AriaRole;
  className?: string;
  testId?: string;
  children?: ReactNode;
} & CSSColorPartialProps &
  CssTextTransformPartialProps;

const StyledElement = styled.div<
  CSSColorPartialProps & CssTextTransformPartialProps & { $tagStyle?: TypographyType }
>`
  ${(props) => getTextColor(props.color, props.colorPicker)};
  ${cssTextTransformPartial};
  ${({ $tagStyle }) => $tagStyle && flattenedTypography[$tagStyle]};
`;

/**
 * A helper component to render on the fly specific HTML elements with specific typography styles.
 * Refactored to a Styled Component without using .attrs for a cleaner logic separation.
 */
export const StyledTypography = styled(
  ({ tag, tagStyle, testId, children, ...props }: StyledTypographyProps) => (
    <StyledElement as={tag} $tagStyle={tagStyle} data-testid={testId} {...props}>
      {children}
    </StyledElement>
  )
)``;
