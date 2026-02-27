'use client';

import type { AriaRole, ReactElement, ReactNode, ElementType } from 'react';
import type { Interpolation } from 'styled-components';
import styled from 'styled-components';
import type { TypographyType } from '@/stylings/typography';
import { typography } from '@/stylings/typography';
import type { CSSColorPartialProps } from '@/components/amplience/partials';
import { getTextColor } from '@/components/amplience/partials';
import type { CssTextTransformPartialProps } from '@/components/amplience/partials/textTransform';
import { cssTextTransformPartial } from '@/components/amplience/partials/textTransform';

const flattenedTypography = (Object.keys(typography) as Array<keyof typeof typography>).reduce(
  (accumulator, key) => ({
    ...accumulator,
    ...typography[key],
  }),
  {} as Record<TypographyType, Interpolation<object>>
);

export type StyledTypographyProps = {
  /**
   * HTML DOM element to render
   */
  tag: ElementType;
  /**
   * CSS Typography style to be used for the element
   */
  tagStyle: TypographyType;
  role?: AriaRole;
  children?: ReactNode;
  className?: string;
  testId?: string;
} & CSSColorPartialProps &
  CssTextTransformPartialProps;

interface StyledElementProps {
  $typographySpecificStyles: Interpolation<object>;
}

const StyledElement = styled.div<
  CSSColorPartialProps &
    CssTextTransformPartialProps & { $typographySpecificStyles: Interpolation<object> }
>`
  ${(props) => getTextColor(props.color, props.colorPicker)};
  ${cssTextTransformPartial};
  ${({ $typographySpecificStyles }: StyledElementProps) => $typographySpecificStyles};

  color: red;
  font-size: 42px;
`;

/**
 * A helper component to render on the fly specific HTML elements with specific typography styles.
 */
export function StyledTypography({
  tag,
  tagStyle,
  color,
  colorPicker,
  textTransform,
  role,
  children,
  className = '',
  testId,
}: StyledTypographyProps): ReactElement {
  const typographySpecificStyles: Interpolation<object> = flattenedTypography[tagStyle];

  return (
    <StyledElement
      as={tag}
      $typographySpecificStyles={typographySpecificStyles}
      className={className}
      data-testid={testId}
      color={color}
      colorPicker={colorPicker}
      textTransform={textTransform}
      role={role}
    >
      {children}
    </StyledElement>
  );
}
