import { css } from 'styled-components';

export interface CSSColorPartialProps {
  color?: string;
  colorPicker?: string;
}

export const getTextColor = (color?: string, colorPicker?: string) => {
  if (colorPicker) return css`color: ${colorPicker};`;
  if (color) return css`color: ${color};`;
  return css``;
};
