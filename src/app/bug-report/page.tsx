'use client';

import styled from 'styled-components';
import { HeadingStrict } from '@/components/HeadingStrict';

const Container = styled.div`
  padding: 50px;
`;

// This is the override that should fix the font size to 36px
const BuggyTitle = styled(HeadingStrict)`
  font-size: 36px;
  color: red;
  font-weight: normal;
`;

export default function BugReportPage() {
  return (
    <Container>
      <h1>Bug Reproduction Page</h1>
      <p>
        The title below is using <code>HeadingStrict</code> with <code>level=1</code> (which has a 96px media query for desktops).
        We are wrapping it in a styled component that sets <code>font-size: 36px</code>.
      </p>
      <p>
        If the bug is present, on screens wider than 1200px, the 96px media query from the base component will override the 36px set here.
      </p>
      
      <div style={{ marginTop: '50px', border: '1px solid #ccc', padding: '20px' }}>
        <BuggyTitle level={1}>
          This should be 36px (Red)
        </BuggyTitle>
      </div>
    </Container>
  );
}
