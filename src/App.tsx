import styled from '@emotion/styled';

function App() {
  return (
    <Container>
      <Heading>안녕하세요</Heading>
    </Container>
  );
}

export default App;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;

const Heading = styled.p`
  font-size: 24px;
  font-weight: 800;
  color: blue;
`;
