import styled from "styled-components";
import Picture from "../Picture";
import CoffeeListing from "../CoffeeListing";
import { CoffeeProvider } from "../../context/CoffeeContext";

const App = () => {
  return (
    <Wrapper>
      <BackgroundImageWrapper>
        <Picture />
      </BackgroundImageWrapper>
      <CoffeeProvider>
        <CoffeeListing />
      </CoffeeProvider>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  min-height: 100%;
  background-color: var(--color-neutral-400);
`;

const BackgroundImageWrapper = styled.div`
  width: 100%;
  height: 300px;
`;

export default App;
