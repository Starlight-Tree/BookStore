import { Box, BoxProps, Image, Link } from "@chakra-ui/react";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
import logo from "../../images/logo_white.png";

const BrandLogo = (props: BoxProps) => {
  return (
    <Box {...props}>
      <Link as={RouterLink} to="/">
        <Image src={logo} />
      </Link>
    </Box>
  );
};

export default BrandLogo;
