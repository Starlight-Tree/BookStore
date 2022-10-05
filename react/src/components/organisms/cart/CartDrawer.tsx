import {
  CloseButton,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Icon,
} from "@chakra-ui/react";
import React from "react";
import { BsCart4 } from "react-icons/bs";
import StyledHeading from "../../atoms/StyledHeading";
import CartCheckoutArea from "./checkout/CartCheckoutArea";
import LineItemList from "./item/LineItemList";

type Props = {
  onClose: () => void;
  isOpen: boolean;
};

const CartDrawer = (props: Props) => {
  const { isOpen, onClose } = props;

  return (
    <Drawer size={{ base: "sm", md: "md" }} onClose={onClose} isOpen={isOpen}>
      <DrawerOverlay>
        <DrawerContent>
          <DrawerBody>
            <Flex flexDir="column" justify="space-between" h="100%" py={4}>
              <StyledHeading textAlign="center" pos="relative">
                <CloseButton
                  aria-label="カートを閉じる"
                  pos="absolute"
                  top={0}
                  left={0}
                  fontSize={16}
                  onClick={onClose}
                />
                <Icon as={BsCart4} mr={4} />
                Cart
              </StyledHeading>

              <LineItemList />

              <CartCheckoutArea />
            </Flex>
          </DrawerBody>
        </DrawerContent>
      </DrawerOverlay>
    </Drawer>
  );
};

export default CartDrawer;
