import { SelectProps } from "@chakra-ui/react";
import React, { ChangeEvent } from "react";
import { useMutateCheckout } from "../../../../hooks/checkout/useMutateCheckout";
import Quantity from "../../../atoms/Quantity";

type Props = SelectProps & {
  item: ShopifyBuy.LineItem;
};

const LineItemQuantity = (props: Props) => {
  const { item, ...selectProps } = props;
  const { mutable, updateLineItemsMutation } = useMutateCheckout();

  const onChangeQuantity = (e: ChangeEvent<HTMLSelectElement>): void => {
    const newQuantity = parseInt(e.target.value, 10);
    mutable &&
      updateLineItemsMutation.mutate([{ id: item.id, quantity: newQuantity }]);
  };

  return (
    <Quantity
      defaultValue={item.quantity}
      onChange={onChangeQuantity}
      isDisabled={!mutable}
      {...selectProps}
    />
  );
};

export default LineItemQuantity;
