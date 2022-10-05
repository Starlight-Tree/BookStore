import { Badge, HStack, StackProps } from "@chakra-ui/react";
import React from "react";

type Props = StackProps & {
  product: ShopifyBuy.Product;
};

const colors: Record<string, string> = {
  default: "gray",
  ACCESSORIES: "red",
  GOODS: "blue",
  SHOES: "yellow",
  "T-SHIRTS": "purple",
};

const ProductLabels = (props: Props) => {
  const { product, ...stackProps } = props;
  const { vendor, productType } = product;
  const colorScheme = colors[productType] || colors.default;

  return (
    <HStack {...stackProps}>
      <Badge variant="outline">{vendor}</Badge>;
      <Badge colorScheme={colorScheme}>{productType}</Badge>
    </HStack>
  );
};

export default ProductLabels;
