import { Heading, Stack } from "@chakra-ui/react";
import React from "react";
import HoverEffectBox from "../../../atoms/HoverEffectBox";
import Card from "../../../molecules/Card";
import RouterLinkBox from "../../../molecules/RouterLinkBox";
import ProductLabels from "../ProductLabels";
import ProductPriceRange from "../ProductPriceRange";

type Props = {
  product: ShopifyBuy.Product;
};

const ProductCard = (props: Props) => {
  const { product } = props;
  const { handle, title, images, availableForSale } = product;

  const soldOut = !availableForSale;

  const soldOutEffectBoxProps = { opacity: 0.5, _hover: undefined };

  const soldOutCardProps = {
    imgOverlayText: "SOLD OUT",
    imgOverlayTextStyle: {
      color: "black",
      fontSize: 28,
      fontWeight: "bold",
    },
  };

  return (
    <HoverEffectBox {...(soldOut && soldOutEffectBoxProps)}>
      <RouterLinkBox h="100%" to={`/product/${handle}`} linkDisabled={soldOut}>
        <Card
          h="100%"
          bg="gray.50"
          _dark={{ bg: "gray.700" }}
          imgSrc={images[0]?.src}
          {...(soldOut && soldOutCardProps)}
        >
          <Stack spacing={4}>
            <ProductLabels product={product} />

            <Heading as="h2" fontSize="20" fontWeight="normal">
              {title}
            </Heading>

            <ProductPriceRange
              product={product}
              fontSize="28"
              fontWeight="bold"
            />
          </Stack>
        </Card>
      </RouterLinkBox>
    </HoverEffectBox>
  );
};

export default ProductCard;
