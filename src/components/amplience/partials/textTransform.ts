import { css } from 'styled-components';

export interface CssTextTransformPartialProps {
  textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
}

export const cssTextTransformPartial = css<CssTextTransformPartialProps>`
  ${({ textTransform }) => textTransform && `text-transform: ${textTransform};`}
`;
