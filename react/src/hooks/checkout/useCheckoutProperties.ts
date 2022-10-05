import { useContext } from "react";
import { CheckoutContext } from "../../providers/CheckoutContextProvider";

export const useCheckoutProperties = () => {
  const { isLoading, isError, checkout } = useContext(CheckoutContext);

  return {
    isLoading,
    isError,
    totalPrice: checkout?.totalPrice ?? "0",
    items: checkout?.lineItems ?? [],
    itemCount:
      checkout?.lineItems.reduce((sum, item) => sum + item.quantity, 0) ?? 0,
    checkoutUrl: checkout?.webUrl ?? "#",
  };
};
