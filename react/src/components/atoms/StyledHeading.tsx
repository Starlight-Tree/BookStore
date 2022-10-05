import { Center, Heading, HeadingProps } from "@chakra-ui/react";
import React from "react";

const StyledHeading = (props: HeadingProps) => {
  return (
    <Center textAlign="center" mb={8}>
      <Heading
        as="h2"
        w="100%"
        borderBottom="2px solid"
        borderColor="brand"
        py={4}
        {...props}
      >
        {props.children}
      </Heading>
    </Center>
  );
};

export default StyledHeading;
