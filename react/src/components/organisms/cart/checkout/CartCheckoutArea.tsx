import { Box, Divider, Flex, Text, VStack } from "@chakra-ui/react";
import React from "react";
import { useCheckoutProperties } from "../../../../hooks/checkout/useCheckoutProperties";
import Price from "../../../atoms/Price";
import Loading from "../../../molecules/Loading";
import CheckoutButton from "./CheckoutButton";

const CartCheckoutArea = () => {
  const { isLoading, isError, itemCount, totalPrice, checkoutUrl } =
    useCheckoutProperties();

  if (isLoading) return <Loading />;

  if (isError || itemCount < 1) return null;

  return (
    <Box p={8}>
      <VStack
        bg="gray.50"
        _dark={{ bg: "gray.700" }}
        borderRadius={12}
        p={8}
        spacing={8}
      >
        <Flex w="100%" justify="space-between" align="center">
          <Text fontSize={16}>合計金額(税込)</Text>
          <Price fontSize={28} fontWeight="bold" price={totalPrice} />
        </Flex>

        <Flex w="100%" justify="space-between" align="center">
          <Text fontSize={16}>送料</Text>
          <Text fontSize={12}>購入手続き画面にてご確認ください</Text>
        </Flex>

        <Divider />

        <CheckoutButton checkoutUrl={checkoutUrl} />

        <Text color="red" _dark={{ color: "red.300" }}>
          ※ テスト決済画面に遷移します
        </Text>
      </VStack>
    </Box>
  );
};

export default CartCheckoutArea;
