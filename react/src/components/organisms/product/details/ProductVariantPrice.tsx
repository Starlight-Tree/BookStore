import { TextProps } from "@chakra-ui/react";
import Price from "../../../atoms/Price";

type Props = TextProps & {
  productVariant: ShopifyBuy.ProductVariant;
};

const ProductVariantPrice = (props: Props) => {
  const { productVariant, ...textProps } = props;

  return <Price price={productVariant.price} {...textProps} />;
};

export default ProductVariantPrice;
