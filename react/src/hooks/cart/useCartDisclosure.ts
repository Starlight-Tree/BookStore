import { useContext } from "react";
import { CartDisclosureContext } from "../../providers/CartDisclosureProvider";

export const useCartDisclosure = () => {
  return useContext(CartDisclosureContext);
};
