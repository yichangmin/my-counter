import styled from '@emotion/styled';

function App() {
  return (
    <Container>
      <Title>This is My First React Page</Title>
      <BodyContainer>
        <NumberText>10</NumberText>
        <NumberInput type='number' />
        <BottomContainer>
          <CircleButton variant='gray'>↺</CircleButton>
          <CircleButton>+</CircleButton>
          <CircleButton>−</CircleButton>
          <CircleButton variant='gray'>↻</CircleButton>
        </BottomContainer>
      </BodyContainer>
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
  background-color: #f0f0f0;
  min-width: 400px;
`;

const Title = styled.p`
  font-size: 36px;
  font-weight: 800;
  color: blue;
  margin-top: 20vh;
`;

const BodyContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: center;
  align-items: center;
  flex: 1;
  gap: 40px;
`;

const NumberText = styled.p`
  font-size: 64px;
  font-weight: 800;
  color: olive;
`;

const NumberInput = styled.input`
  height: 40px;
  border: none;
  outline: 4px solid green;
  padding: 8px;
  font-size: 40px;
  font-weight: 800;
  width: 300px;
  color: gray;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: textfield;
  text-align: right;

  /* 스피너(spinner) 제거 */
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`;

const CircleButton = styled.button<{ variant?: 'green' | 'gray' }>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: ${({ variant = 'green' }) => (variant === 'gray' ? '#757575' : '#4caf50')};
  color: white;
  border: none;
  cursor: pointer;
  font-size: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);

  &:hover {
    background-color: ${({ variant = 'green' }) => (variant === 'gray' ? '#9e9e9e' : '#66bb6a')};
    transform: scale(1.1);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  }

  &:active {
    transform: scale(0.95);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    background-color: ${({ variant = 'green' }) => (variant === 'gray' ? '#616161' : '#388e3c')};
  }
`;

const BottomContainer = styled.div`
  display: flex;
  gap: 20px;
`;
