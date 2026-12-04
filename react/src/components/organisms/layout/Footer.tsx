import { Box, Text, VStack } from "@chakra-ui/react";
import React from "react";
import BrandLogo from "../../atoms/BrandLogo";
import Container from "../../atoms/layout/Container";

const Footer = () => {
  return (
    <Box as="footer" bg="gray.500" _dark={{ bg: "gray.700" }}>
      <Container>
        <VStack py={8}>
          <BrandLogo w={{ base: "60%", lg: "30%" }} m="auto" />
          <Text color="white">© Starlight Books All Rights Reserved</Text>
        </VStack>
      </Container>
    </Box>
  );
};

export default Footer;
