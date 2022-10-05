import { createContext, ReactNode, useState } from "react";

type CheckoutMutableFlagContextType = {
  checkoutMutableFlag: boolean;
  setCheckoutMutableFlag: React.Dispatch<React.SetStateAction<boolean>>;
};

type CheckoutMutableFlagProviderProps = {
  children: ReactNode;
};

export const CheckoutMutableFlagContext =
  createContext<CheckoutMutableFlagContextType>(
    {} as CheckoutMutableFlagContextType
  );

export const CheckoutMutableFlagProvider = (
  props: CheckoutMutableFlagProviderProps
) => {
  const { children } = props;
  const [checkoutMutableFlag, setCheckoutMutableFlag] =
    useState<boolean>(false);

  return (
    <CheckoutMutableFlagContext.Provider
      value={{ checkoutMutableFlag, setCheckoutMutableFlag }}
    >
      {children}
    </CheckoutMutableFlagContext.Provider>
  );
};
