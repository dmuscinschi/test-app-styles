import { css, Interpolation } from 'styled-components';

export type TypographyType = 'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6';

const H1Mobile = css`
  font-size: 2rem;
`;

const H1Tablet = css`
  font-size: 4rem;
`;

const H1Desktop = css`
  font-size: 6rem; /* 96px */
`;

export const typography = {
  headings: {
    H1: css`
      ${H1Mobile}

      @media (min-width: 768px) {
        ${H1Tablet}
      }

      @media (min-width: 1200px) {
        ${H1Desktop}
      }
    `,
    H2: css`
      font-size: 2rem;
    `,
    H3: css`
      font-size: 1.75rem;
    `,
    H4: css`
      font-size: 1.5rem;
    `,
    H5: css`
      font-size: 1.25rem;
    `,
    H6: css`
      font-size: 1rem;
    `,
  } as Record<TypographyType, Interpolation<object>>,
};
