import { useContext } from "react";
import client from "../../config/clients/shopify-buy";
import { CheckoutMutableFlagContext } from "../../providers/CheckoutMutableFlagProvider";
import { useCartDisclosure } from "../cart/useCartDisclosure";
import { useCreateCheckoutMutation } from "./useCreateCheckoutMutation";

export const useMutateCheckout = () => {
  const { checkoutMutableFlag: mutable } = useContext(
    CheckoutMutableFlagContext
  );

  const { onOpen } = useCartDisclosure();

  const addLineItemsMutation = useCreateCheckoutMutation<
    ShopifyBuy.Cart,
    ShopifyBuy.LineItemToAdd[]
  >({
    checkoutMutationFn: (checkoutId, lineItemsToAdd) =>
      client.checkout.addLineItems(checkoutId, lineItemsToAdd),
    onSuccess: () => onOpen(),
    onSuccessToast: {
      position: "top-left",
      title: "カートに追加しました！",
      status: "success",
      isClosable: true,
    },
    onErrorToast: {
      position: "top-left",
      title: "追加に失敗しました",
      status: "error",
      isClosable: true,
    },
  });

  const removeLineItemsMutation = useCreateCheckoutMutation<
    ShopifyBuy.Cart,
    string[]
  >({
    checkoutMutationFn: (checkoutId, removeLineItems) =>
      client.checkout.removeLineItems(checkoutId, removeLineItems),
    onSuccessToast: {
      position: "top-left",
      title: "カートから削除しました",
      status: "success",
      isClosable: true,
    },
  });

  const updateLineItemsMutation = useCreateCheckoutMutation<
    ShopifyBuy.Cart,
    ShopifyBuy.AttributeInput[]
  >({
    checkoutMutationFn: (checkoutId, updateLineItems) =>
      client.checkout.updateLineItems(checkoutId, updateLineItems),
    onSuccessToast: {
      position: "top-left",
      title: "カートを更新しました",
      status: "success",
      isClosable: true,
    },
  });

  return {
    mutable,
    addLineItemsMutation,
    removeLineItemsMutation,
    updateLineItemsMutation,
  };
};
