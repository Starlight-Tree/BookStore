import { Flex, HStack, Text, VStack } from "@chakra-ui/react";
import React, { ChangeEvent } from "react";
import { useMutateCheckout } from "../../../../hooks/checkout/useMutateCheckout";
import { useLineItemToAdd } from "../../../../hooks/product/useLineItemToAdd";
import Quantity from "../../../atoms/Quantity";
import AddToCartButton from "./AddToCartButton";
import ProductOptions from "./ProductOptions";
import ProductVariantPrice from "./ProductVariantPrice";

type Props = {
  product: ShopifyBuy.Product;
};

const ProductForm = (props: Props) => {
  const { product } = props;
  const { mutable, addLineItemsMutation } = useMutateCheckout();
  const { lineItem, setVariantId, setQuantity } = useLineItemToAdd(
    String(product.variants[0].id)
  );

  const onChangeOptions = (variantId: string): void => setVariantId(variantId);

  const onChangeQuantity = (e: ChangeEvent<HTMLSelectElement>): void =>
    setQuantity(parseInt(e.target.value, 10));

  const onClickAddCart = () => {
    if (!mutable) return;
    addLineItemsMutation.mutate([lineItem]);
  };

  const currentVariant = product.variants.find(
    (v) => v.id === lineItem.variantId
  );

  return (
    <VStack spacing={8} maxW={{ base: "100%", lg: "80%" }}>
      {currentVariant && (
        <ProductVariantPrice
          productVariant={currentVariant}
          fontSize={40}
          fontWeight="bold"
          my={4}
        />
      )}

      <Flex w="100%">
        <ProductOptions product={product} onChange={onChangeOptions} />
      </Flex>

      <Flex w="100%" gap={8} wrap="wrap" justify="center">
        <HStack>
          <Text minW={8}>数量</Text>
          <Quantity
            maxW={20}
            value={lineItem.quantity}
            onChange={onChangeQuantity}
          />
        </HStack>

        <AddToCartButton
          onClick={onClickAddCart}
          mutation={addLineItemsMutation}
          soldOut={!currentVariant?.available}
        />
      </Flex>
    </VStack>
  );
};

export default ProductForm;
