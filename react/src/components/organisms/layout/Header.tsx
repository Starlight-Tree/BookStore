import { Box, Flex, Spacer } from "@chakra-ui/react";
import React from "react";
import BrandLogo from "../../atoms/BrandLogo";
import ColorModeIconButton from "../../atoms/iconButton/ColorModeIconButton";
import GuideLinkIconButton from "../../atoms/iconButton/GuideLinkIconButton";
import Container from "../../atoms/layout/Container";
import CartIconButton from "../cart/icon/CartIconButton";

const Header = () => {
  return (
    <Box as="header" bg="brand">
      <Container py={{ base: 4, sm: 6, lg: 8 }}>
        <Flex align="center" gap={{ base: 4, sm: 6, lg: 8 }}>
          <BrandLogo w={{ base: 52, sm: 96, lg: "600px" }} />

          <Spacer />

          <GuideLinkIconButton />
          <ColorModeIconButton />
          <CartIconButton />
        </Flex>
      </Container>
    </Box>
  );
};

export default Header;
