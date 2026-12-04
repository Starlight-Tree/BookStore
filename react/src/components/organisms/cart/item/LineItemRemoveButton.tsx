import { Icon, IconButton } from "@chakra-ui/react";
import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { useMutateCheckout } from "../../../../hooks/checkout/useMutateCheckout";

type Props = {
  item: ShopifyBuy.LineItem;
};

const LineItemRemoveButton = (props: Props) => {
  const { item } = props;
  const { mutable, removeLineItemsMutation } = useMutateCheckout();

  const onClickRemoveButton = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ): void => {
    mutable && removeLineItemsMutation.mutate([String(item.id)]);
  };

  return (
    <IconButton
      bg="transparent"
      color="black"
      _dark={{ color: "white" }}
      aria-label={`${item.title}を削除する`}
      icon={<Icon as={AiOutlineCloseCircle} />}
      onClick={onClickRemoveButton}
      disabled={!mutable}
    />
  );
};

export default LineItemRemoveButton;
