import { AddIcon } from "@chakra-ui/icons";
import { ButtonProps, Circle } from "@chakra-ui/react";
import React from "react";
import { UseMutationResult } from "react-query";
import PrimaryButton from "../../../atoms/button/PrimaryButton";

type Props = ButtonProps & {
  soldOut: boolean;
  mutation: UseMutationResult<
    ShopifyBuy.Cart,
    Error,
    ShopifyBuy.LineItemToAdd[]
  >;
};

const AddToCartButton = (props: Props) => {
  const { soldOut, mutation, ...buttonProps } = props;

  return (
    <PrimaryButton
      loadingText="追加しています..."
      isLoading={mutation.isLoading}
      disabled={mutation.isLoading || soldOut}
      {...buttonProps}
    >
      {soldOut ? (
        "品切れ"
      ) : (
        <>
          <Circle bg="white" p={2} mr={2}>
            <AddIcon color="red.500" />
          </Circle>
          カートに入れる
        </>
      )}
    </PrimaryButton>
  );
};

export default AddToCartButton;
