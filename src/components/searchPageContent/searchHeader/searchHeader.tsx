'use client';

import { S } from './styles';

export function SearchHeader() {
  return (
    <S.Title level={1} testId="search-header-title">
      Search results
    </S.Title>
  );
}
