import { Box } from "@chakra-ui/react";
import React from "react";
import { BsCart4 } from "react-icons/bs";
import { useCartDisclosure } from "../../../../hooks/cart/useCartDisclosure";
import StyledIconButton from "../../../atoms/iconButton/StyledIconButton";
import CartDrawer from "../CartDrawer";
import LineItemCountBadge from "./LineItemCountBadge";

const CartIconButton = () => {
  const { isOpen, onOpen, onClose } = useCartDisclosure();

  return (
    <Box pos="relative">
      <StyledIconButton
        aria-label="カートに入れる"
        icon={<BsCart4 />}
        onClick={onOpen}
      ></StyledIconButton>

      <LineItemCountBadge
        pos="absolute"
        bottom={{ base: -2, lg: -2 }}
        right={{ base: -2, lg: -4 }}
        w={{ base: 6, lg: 8 }}
        h={{ base: 6, lg: 8 }}
        fontSize={{ base: 16, lg: 20 }}
      />

      <CartDrawer isOpen={isOpen} onClose={onClose} />
    </Box>
  );
};

export default CartIconButton;
