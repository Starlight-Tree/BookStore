import {
  Center,
  CenterProps,
  Image,
  ImageProps,
  Text,
  TextProps,
} from "@chakra-ui/react";
import React from "react";

type Props = CenterProps & {
  src: string;
  text: string;
  textProps?: Omit<TextProps, "pos" | "position">;
  imageProps?: ImageProps;
};

const ImageWithOverlayText = (props: Props) => {
  const { src, text, textProps, imageProps, ...centerProps } = props;

  return (
    <Center pos="relative" {...centerProps}>
      <Text pos="absolute" {...textProps}>
        {text}
      </Text>
      <Image
        src={src}
        maxW="100%"
        maxH="100%"
        objectFit="contain"
        {...imageProps}
      />
    </Center>
  );
};

export default ImageWithOverlayText;
