import { Box, HStack, Image, Text, VStack } from "@chakra-ui/react";
import React from "react";
import Price from "../../../atoms/Price";
import LineItemQuantity from "./LineItemQuantity";
import LineItemRemoveButton from "./LineItemRemoveButton";

type Props = {
  item: ShopifyBuy.LineItem;
};

const LineItem = (props: Props) => {
  const { item } = props;

  return (
    <HStack
      pos="relative"
      bg="white"
      borderColor="gray.200"
      _dark={{ bg: "gray.700", borderColor: "gray.600" }}
      borderWidth={2}
      borderRadius={12}
      p={4}
      spacing={4}
      shadow="sm"
    >
      <Box w="20%">
        <Image src={item.variant.image.src} />
      </Box>

      <Box w="55%">
        <VStack align="start">
          <Text fontSize={16} fontWeight="bold">
            {item.title}
          </Text>
          <Text fontSize={14} fontWeight="normal" color="gray.500">
            {item.variant.title}
          </Text>
        </VStack>
      </Box>

      <Box w="25%">
        <VStack>
          <Price
            fontSize={20}
            fontWeight="bold"
            price={parseInt(item.variant.price, 10) * item.quantity}
          />
          <LineItemQuantity item={item} maxW={20} />
        </VStack>
      </Box>

      <Box pos="absolute" top={-4} left={-8} ml={0} p={0} fontSize={20}>
        <LineItemRemoveButton item={item} />
      </Box>
    </HStack>
  );
};

export default LineItem;
