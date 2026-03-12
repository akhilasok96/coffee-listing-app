import Star_fill from "/public/icons/Star_fill.svg";
import Star from "/public/icons/Star.svg";

export const COLORS = {
  white: "hsl(0, 0%, 100%)",
  neutral: {
    100: "hsl(38, 91%, 96%)",
    150: "hsl(220, 5%, 60%)",
    200: "hsl(214, 10%, 30%)",
    300: "hsl(218, 6%, 10%)",
    400: "hsl(207, 6%, 3%)",
  },
  yellow: {
    100: `hsl(40, 88%, 68%)`,
  },
  green: {
    100: `hsl(144, 39%, 81%)`,
  },
  red: {
    100: `hsl(10, 51%, 55%)`,
  },
};

export const WEIGHTS = {
  normal: 400,
  medium: 550,
  bold: 700,
};

export const BREAKPOINTS = {
  phone: 600,
  tablet: 950,
  laptop: 1300,
};

export const StarIcon = {
  rated: Star_fill,
  unrated: Star,
};

export const QUERIES = {
  phoneAndSmaller: `(max-width: ${BREAKPOINTS.phone / 16}rem)`,
  tabletAndSmaller: `(max-width: ${BREAKPOINTS.tablet / 16}rem)`,
  laptopAndSmaller: `(max-width: ${BREAKPOINTS.laptop / 16}rem)`,
  laptopAndHigher: `(min-width: ${BREAKPOINTS.laptop / 16}rem)`,
};

export const FAMILIES = {
  serif: '"Inter", Georgia, serif',
  sansSerif:
    '"Helvetica Neue", Helvetica, "Franklin Gothic Medium", "Franklin Gothic", "ITC Franklin Gothic", sans-serif',
};
