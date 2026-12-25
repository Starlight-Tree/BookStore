import { UseToastOptions } from "@chakra-ui/react";
import client from "../../config/clients/shopify-buy";
import { useCartDisclosure } from "../cart/useCartDisclosure";
import { useCheckoutMutable } from "./useCheckoutMutable";
import { useCreateCheckoutMutation } from "./useCreateCheckoutMutation";

const cartToast = (
  status: UseToastOptions["status"],
  title: string
): UseToastOptions => ({
  position: "top-left",
  title,
  status,
  isClosable: true,
});

export const useMutateCheckout = () => {
  const mutable = useCheckoutMutable();
  const { onOpen } = useCartDisclosure();

  const addLineItemsMutation = useCreateCheckoutMutation<
    ShopifyBuy.Cart,
    ShopifyBuy.LineItemToAdd[]
  >({
    checkoutMutationFn: (checkoutId, lineItemsToAdd) =>
      client.checkout.addLineItems(checkoutId, lineItemsToAdd),
    onSuccess: () => onOpen(),
    onSuccessToast: cartToast("success", "カートに追加しました！"),
    onErrorToast: cartToast("error", "追加に失敗しました"),
  });

  const removeLineItemsMutation = useCreateCheckoutMutation<
    ShopifyBuy.Cart,
    string[]
  >({
    checkoutMutationFn: (checkoutId, removeLineItems) =>
      client.checkout.removeLineItems(checkoutId, removeLineItems),
    onSuccessToast: cartToast("success", "カートから削除しました"),
    onErrorToast: cartToast("error", "削除に失敗しました"),
  });

  const updateLineItemsMutation = useCreateCheckoutMutation<
    ShopifyBuy.Cart,
    ShopifyBuy.AttributeInput[]
  >({
    checkoutMutationFn: (checkoutId, updateLineItems) =>
      client.checkout.updateLineItems(checkoutId, updateLineItems),
    onSuccessToast: cartToast("success", "カートを更新しました"),
    onErrorToast: cartToast("error", "更新に失敗しました"),
  });

  return {
    mutable,
    addLineItemsMutation,
    removeLineItemsMutation,
    updateLineItemsMutation,
  };
};
