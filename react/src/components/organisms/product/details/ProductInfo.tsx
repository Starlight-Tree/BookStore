import { Box, Center, Heading, Stack, StackDivider } from "@chakra-ui/react";
import React from "react";
import ProductLabels from "../ProductLabels";

type Props = {
  product: ShopifyBuy.Product;
};

const ProductInfo = (props: Props) => {
  const { product } = props;
  const { title, descriptionHtml } = product;

  return (
    <>
      <ProductLabels product={product} />
      <Stack
        spacing={8}
        align="center"
        divider={
          <StackDivider
            borderColor="gray.200"
            _dark={{ borderColor: "gray.600" }}
          />
        }
      >
        <Center w="100%">
          <Heading as="h1" fontSize={48}>
            {title}
          </Heading>
        </Center>

        <Stack w={{ base: "100%", lg: "80%" }} p={4} spacing={4}>
          <Box
            lineHeight="8"
            dangerouslySetInnerHTML={{ __html: descriptionHtml }}
          />
        </Stack>
      </Stack>
    </>
  );
};

export default ProductInfo;
