import { IconButton, IconButtonProps } from "@chakra-ui/react";
import React from "react";

const StyledIconButton = (props: IconButtonProps) => {
  return (
    <IconButton
      w={{ base: "10", md: "12", lg: "16" }}
      h={{ base: "10", md: "12", lg: "16" }}
      fontSize={{ base: "20", md: "24", lg: "28" }}
      bg="white"
      color="brand"
      {...props}
    />
  );
};

export default StyledIconButton;
