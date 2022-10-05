import { Box, BoxProps, Image, TextProps } from "@chakra-ui/react";
import React from "react";
import ImageWithOverlayText from "./image/ImageWithOverlayText";

type Props = BoxProps & {
  imgSrc: string;
  imgOverlayText?: string;
  imgOverlayTextStyle?: TextProps;
};

const Card = (props: Props) => {
  const { imgSrc, imgOverlayText, imgOverlayTextStyle, children, ...boxProps } =
    props;

  return (
    <Box
      borderColor="brand"
      borderWidth={8}
      borderRadius={12}
      overflow="hidden"
      {...boxProps}
    >
      <Box h="200px" bg="gray.800" borderColor="black" borderWidth={4}>
        {!!imgOverlayText ? (
          <ImageWithOverlayText
            src={imgSrc}
            text={imgOverlayText}
            textProps={imgOverlayTextStyle}
            imageProps={{ objectFit: "contain" }}
            w="100%"
            h="100%"
          />
        ) : (
          <Image src={imgSrc} objectFit="contain" w="100%" h="100%" />
        )}
      </Box>

      <Box px={8} py={4}>
        {children}
      </Box>
    </Box>
  );
};

export default Card;
