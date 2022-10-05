import { useDisclosure } from "@chakra-ui/react";
import { createContext, ReactNode } from "react";

type CheckoutMutableFlagProviderProps = {
  children: ReactNode;
};

type CartDisclosureContextType = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export const CartDisclosureContext = createContext<CartDisclosureContextType>({
  isOpen: false,
  onOpen: () => {},
  onClose: () => {},
});

export const CartDisclosureProvider = (
  props: CheckoutMutableFlagProviderProps
) => {
  const { children } = props;
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <CartDisclosureContext.Provider value={{ isOpen, onOpen, onClose }}>
      {children}
    </CartDisclosureContext.Provider>
  );
};
