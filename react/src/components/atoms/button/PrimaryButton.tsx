import { Button, ButtonProps } from "@chakra-ui/react";
import React from "react";

const PrimaryButton = (props: ButtonProps) => {
  return (
    <Button
      bg="red.500"
      color="white"
      fontSize={20}
      p={8}
      _hover={{ opacity: 0.8 }}
      {...props}
    >
      {props.children}
    </Button>
  );
};

export default PrimaryButton;
