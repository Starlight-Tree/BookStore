import { Box, BoxProps } from "@chakra-ui/react";
import React from "react";

const HoverEffectBoxx = (props: BoxProps) => {
  return (
    <Box
      transition=".3s"
      shadow="md"
      _hover={{
        opacity: 0.8,
        shadow: "2xl",
        transform: "auto",
        translateY: -2,
      }}
      {...props}
    >
      {props.children}
    </Box>
  );
};

export default HoverEffectBoxx;
