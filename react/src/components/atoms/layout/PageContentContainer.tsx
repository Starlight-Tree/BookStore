import { ContainerProps } from "@chakra-ui/react";
import React from "react";
import Container from "./Container";

const PageContentContainer = (props: ContainerProps) => {
  return (
    <Container minH="100vh" py={8} {...props}>
      {props.children}
    </Container>
  );
};

export default PageContentContainer;
