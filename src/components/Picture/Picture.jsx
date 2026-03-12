import { QUERIES } from "../../constants/constants";
import styled from "styled-components";

const Picture = () => {
  return (
    <picture>
      <source media={QUERIES.phoneAndSmaller} srcSet='/images/bg-cafe-sm.jpg' />

      <source media={QUERIES.tabletAndSmaller} srcSet='/images/bg-cafe.jpg' />

      <Image src='/images/bg-cafe-lg.jpg' alt='Cafe background' />
    </picture>
  );
};

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export default Picture;
