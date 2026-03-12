// ==========================================
// 1. IMPORTS
// ==========================================
import styled from "styled-components";
import { useCoffee } from "../../context/CoffeeContext";
import CoffeeCard from "../CoffeeCard";
import FilterButtonGroup from "../FilterButtonGroup/FilterButtonGroup";

// ==========================================
// 2. CONSTANTS & HELPER FUNCTIONS
// ==========================================
const getFilteredCoffee = (coffeeList, filterType) => {
  if (!coffeeList) return [];

  if (filterType === "available") {
    return coffeeList.filter((item) => item.available);
  }

  return coffeeList;
};

// ==========================================
// 3. MAIN COMPONENT
// ==========================================
const CoffeeListing = () => {
  // --- A. STATE & HOOKS ---
  const { coffee, isLoading, currentFilter, error } = useCoffee();

  // --- B. DERIVED STATE & MEMOS ---
  const filteredCoffee = getFilteredCoffee(coffee, currentFilter);

  // --- C. EFFECTS ---
  // (None required for this component)

  // --- D. EVENT HANDLERS ---
  // (None required for this component)

  // --- E. RENDER GUARDS ---
  if (isLoading) return <h1>Loading....</h1>;
  if (error) return <h1>{error}</h1>;
  if (!coffee) return null;

  // --- F. RENDER (JSX) ---
  return (
    <CoffeeListingWrapper>
      <CoffeeListingHeaderWrapper>
        <DecorationVector src='/vector/vector.svg' alt='decoration' />
        <Info>
          <Title>Our Collection</Title>
          <Description>
            Introducing our Coffee Collection, a selection of unique coffees
            from different roast types and origins, expertly roasted in small
            batches and shipped fresh weekly.
          </Description>
        </Info>
      </CoffeeListingHeaderWrapper>

      <FilterButtonGroup />

      <CoffeeListingCards>
        {filteredCoffee?.map((item) => (
          <CoffeeCard item={item} key={item.id} />
        ))}
      </CoffeeListingCards>
    </CoffeeListingWrapper>
  );
};

// ==========================================
// 4. STYLED COMPONENTS
// ==========================================
const CoffeeListingWrapper = styled.div`
  isolation: isolate;
  position: relative;
  width: 90%;
  background-color: var(--color-neutral-300);
  margin-inline: auto;
  padding-block: 48px;
  padding-inline: 30px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  margin-top: -180px;
  overflow: hidden;
`;

const CoffeeListingHeaderWrapper = styled.div``;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const DecorationVector = styled.img`
  width: 200px;
  position: absolute;
  left: 50%;
  transform: translate(40px, -20px);
  z-index: -1;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  color: var(--color-neutral-100);
`;

const Description = styled.p`
  font-size: 1rem;
  text-align: center;
  color: var(--color-neutral-150);
  max-width: 50ch;
`;

const CoffeeListingCards = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
`;

// ==========================================
// 5. EXPORTS
// ==========================================
export default CoffeeListing;
