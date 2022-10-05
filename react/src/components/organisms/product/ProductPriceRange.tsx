import { TextProps } from "@chakra-ui/react";
import React from "react";
import Price, { PriceRange } from "../../atoms/Price";

type Props = TextProps & {
  product: ShopifyBuy.Product;
};

const ProductPriceRange = (props: Props) => {
  const { product, ...textProps } = props;
  const priceRange = generatePriceRange(product.variants);

  return <Price price={priceRange} {...textProps} />;
};

const generatePriceRange = (
  variants: ShopifyBuy.ProductVariant[]
): PriceRange => {
  const prices: PriceRange = { min: null, max: null };

  variants.forEach((variant, index) => {
    const price = parseInt(variant.price, 10);

    if (index === 0) {
      prices.min = price;
      prices.max = price;
      return;
    }

    if (prices.min && price < prices.min) prices.min = price;
    if (prices.max && price > prices.max) prices.max = price;
  });

  return prices;
};

export default ProductPriceRange;
