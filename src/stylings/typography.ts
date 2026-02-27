import { css, Interpolation } from 'styled-components';

export type TypographyType = 'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6';

export const typography = {
  headings: {
    H1: css`
      font-size: 2.5rem;
      font-weight: 700;
      line-height: 1.2;
    `,
    H2: css`
      font-size: 2rem;
      font-weight: 700;
      line-height: 1.3;
    `,
    H3: css`
      font-size: 1.75rem;
      font-weight: 600;
      line-height: 1.4;
    `,
    H4: css`
      font-size: 1.5rem;
      font-weight: 600;
      line-height: 1.5;
    `,
    H5: css`
      font-size: 1.25rem;
      font-weight: 500;
      line-height: 1.6;
    `,
    H6: css`
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.7;
    `,
  } as Record<TypographyType, Interpolation<object>>,
};
