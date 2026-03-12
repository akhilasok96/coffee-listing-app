import styled from "styled-components";
import { useCoffee } from "../../context/CoffeeContext";

const FilterButtonGroup = () => {
  const { currentFilter, toggleAvailabilityFilter } = useCoffee();

  return (
    <Wrapper>
      <AllProductsButtton
        $currentFilter={currentFilter}
        onClick={() => toggleAvailabilityFilter("all")}
      >
        All Products
      </AllProductsButtton>
      <AvailableProductsButtton
        $currentFilter={currentFilter}
        onClick={() => toggleAvailabilityFilter("available")}
      >
        Available Now
      </AvailableProductsButtton>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 32px;
`;

const Button = styled.button`
  font: inherit;
  font-size: 0.95rem;
  font-weight: var(--font-weight-bold);
  padding-block: 4px;
  padding-inline: 8px;
  border-radius: 8px;
`;

const AllProductsButtton = styled(Button)`
  background-color: ${(props) =>
    props.$currentFilter === "all" ? `var(--color-neutral-200)` : ""};
`;

const AvailableProductsButtton = styled(Button)`
  background-color: ${(props) =>
    props.$currentFilter === "available" ? `var(--color-neutral-200)` : ""};
`;

export default FilterButtonGroup;
