import { useContext } from "react";
import { CheckoutMutableFlagContext } from "../../providers/CheckoutMutableFlagProvider";

export const useCheckoutMutable = () => {
  const { checkoutMutableFlag } = useContext(CheckoutMutableFlagContext);

  return checkoutMutableFlag;
};
