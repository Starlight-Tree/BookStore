import { Text, TextProps } from "@chakra-ui/react";
import React from "react";

export type PriceRange = Record<"min" | "max", number | null>;

type Props = TextProps & {
  price: number | string | PriceRange;
};

const Price = (props: Props) => {
  const { price, ...textProps } = props;

  return (
    <Text {...textProps}>
      {typeof price === "number"
        ? formattedPrice(price)
        : typeof price === "string"
        ? formattedPrice(price)
        : price.min === price.max
        ? formattedPrice(price.min)
        : `${formattedPrice(price.min)} ~ ${formattedPrice(price.max)}`}
    </Text>
  );
};

const formattedPrice = (price: number | string | null): string => {
  if (price === null) return "-";

  return Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
  }).format(typeof price === "string" ? parseInt(price, 10) : price);
};

export default Price;
