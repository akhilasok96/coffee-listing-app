import styled from "styled-components";
import { StarIcon } from "../../constants/constants";

const CoffeeCard = (props) => {
  const { item } = props;
  const { name, image, price, rating, votes, popular, available } = item;

  return (
    <CoffeeCardWrapper>
      <CoffeeCardHeader>
        <Image src={image} alt={name} />
        {popular && <Tag>Popular</Tag>}
      </CoffeeCardHeader>
      <CoffeeCardInfo>
        <CoffeeName>{name}</CoffeeName>
        <PriceTag>{price}</PriceTag>
      </CoffeeCardInfo>
      <CoffeeCardRatingWrapper>
        <CoffeeCardRating>
          <RatingStar
            src={`${votes > 0 ? StarIcon.rated : StarIcon.unrated}`}
            alt='star rating'
          />
          <RatingInfo>
            <Rating>{votes > 0 ? Number(rating).toFixed(1) : ""}</Rating>
            <Votes>{votes > 0 ? `${votes} votes` : "No ratings"}</Votes>
          </RatingInfo>
        </CoffeeCardRating>
        <Availability>{available ? "" : "Sold Out"}</Availability>
      </CoffeeCardRatingWrapper>
    </CoffeeCardWrapper>
  );
};

const CoffeeCardWrapper = styled.article`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CoffeeCardHeader = styled.div`
  width: 100%;
  position: relative;
`;

const CoffeeName = styled.h3`
  color: var(--color-neutral-100);
`;

const Image = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: 12px;
`;

const Tag = styled.span`
  position: absolute;
  top: 5px;
  left: 10px;
  font-size: 0.7rem;
  color: var(--color-neutral-400);
  font-weight: var(--font-weight-medium);
  background-color: var(--color-yellow-100);
  padding-inline: 8px;
  border-radius: 999px;
  width: fit-content;
`;

const CoffeeCardInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const PriceTag = styled.span`
  font-size: 0.65rem;
  color: var(--color-neutral-400);
  font-weight: var(--font-weight-medium);
  background-color: var(--color-green-100);
  padding-inline: 6px;
  padding-block: 2px;
  border-radius: 4px;
  width: fit-content;
`;

const CoffeeCardRatingWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Availability = styled.p`
  font-size: 0.75rem;
  color: var(--color-red-100);
  font-weight: var(--font-weight-bold);
`;

const CoffeeCardRating = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const RatingStar = styled.img``;

const RatingInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const Rating = styled.p`
  font-size: 0.95rem;
  color: var(--color-neutral-100);
  font-weight: var(--font-weight-bold);
`;

const Votes = styled.span`
  font-size: 0.85rem;
  font-weight: var(--font-weight-medium);
  color: var(--color-neutral-150);

  &::before {
    content: "(";
  }

  &::after {
    content: ")";
  }
`;

export default CoffeeCard;
