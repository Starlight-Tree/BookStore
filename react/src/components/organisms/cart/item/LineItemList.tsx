import { Center, VStack } from "@chakra-ui/react";
import React from "react";
import { useCheckoutProperties } from "../../../../hooks/checkout/useCheckoutProperties";
import { useMutateCheckout } from "../../../../hooks/checkout/useMutateCheckout";
import Loading from "../../../molecules/Loading";
import LineItem from "./LineItem";

const LineItemList = () => {
  const { items, itemCount, isLoading, isError } = useCheckoutProperties();
  const { mutable } = useMutateCheckout();

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : isError ? (
        <Center h="100%">カートの読み込み中にエラーが発生しました。</Center>
      ) : itemCount < 1 ? (
        <Center h="100%">カート内に商品がありません。</Center>
      ) : (
        <VStack p={2} spacing={2} {...(!mutable && { opacity: 0.5 })}>
          {items.map((item) => (
            <LineItem key={item.id} item={item} />
          ))}
        </VStack>
      )}
    </>
  );
};

export default LineItemList;
