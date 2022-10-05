import { Center, CenterProps } from "@chakra-ui/react";
import React from "react";
import { useCheckoutProperties } from "../../../../hooks/checkout/useCheckoutProperties";

const LineItemCountBadge = (props: CenterProps) => {
  const { itemCount } = useCheckoutProperties();

  if (itemCount < 1) return null;

  return (
    <>
      <Center color="white" bg="red.500" borderRadius="50%" {...props}>
        {itemCount}
      </Center>
    </>
  );
};

export default LineItemCountBadge;
