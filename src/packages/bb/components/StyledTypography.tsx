'use client';

import type { AriaRole, ReactElement, ReactNode, ElementType } from 'react';
import type { Interpolation } from 'styled-components';
import styled from 'styled-components';
import type { TypographyType } from '../stylings/typography';
import { typography } from '../stylings/typography';
import type { CSSColorPartialProps } from './amplience/partials';
import { getTextColor } from './amplience/partials';
import type { CssTextTransformPartialProps } from './amplience/partials/textTransform';
import { cssTextTransformPartial } from './amplience/partials/textTransform';

const flattenedTypography = (Object.keys(typography) as Array<keyof typeof typography>).reduce(
  (accumulator, key) => ({
    ...accumulator,
    ...typography[key],
  }),
  {} as Record<TypographyType, Interpolation<object>>
);

export type StyledTypographyProps = {
  tag: ElementType;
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
`;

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
