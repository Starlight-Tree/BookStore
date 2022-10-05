import { createContext, ReactNode, useContext, useEffect } from "react";
import { useQuery } from "react-query";
import { useFetchOrCreateCheckout } from "../hooks/checkout/useFetchOrCreateCheckout";
import { CheckoutMutableFlagContext } from "./CheckoutMutableFlagProvider";

type CheckoutContextType = {
  isLoading: boolean;
  isError: boolean;
  checkout: ShopifyBuy.Cart | undefined;
  error: Error | null;
};

type CheckoutProviderProps = {
  children: ReactNode;
};

export const CheckoutContext = createContext<CheckoutContextType>({
  isLoading: false,
  isError: false,
  checkout: undefined,
  error: null,
});

export const CheckoutProvider = (props: CheckoutProviderProps) => {
  const { children } = props;
  const { setCheckoutMutableFlag } = useContext(CheckoutMutableFlagContext);
  const { fetchOrCreateCheckout } = useFetchOrCreateCheckout();

  const {
    isLoading,
    isError,
    isSuccess,
    data: checkout,
    error,
  } = useQuery<ShopifyBuy.Cart, Error>("checkout", fetchOrCreateCheckout);

  // checkout の取得を終えるまでは、checkout に対する mutation を実行不可にする
  useEffect(() => {
    setCheckoutMutableFlag(!!checkout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess]);

  if (isError) console.log(error);

  return (
    <CheckoutContext.Provider value={{ isLoading, isError, checkout, error }}>
      {children}
    </CheckoutContext.Provider>
  );
};
