import {
  Container as ChakuraContainer,
  ContainerProps,
} from "@chakra-ui/react";
import React from "react";

const Container = (props: ContainerProps) => {
  return (
    <ChakuraContainer maxW="1500px" px={{ base: 4, lg: 8 }} {...props}>
      {props.children}
    </ChakuraContainer>
  );
};

export default Container;
