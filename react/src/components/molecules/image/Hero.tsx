import {
  Box,
  Center,
  ScaleFade,
  SlideFade,
  Text,
  VStack,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

type Props = {
  imgSrc: string;
  overlayText: string;
  overlaySubText: string;
};

const Hero = (props: Props) => {
  const { imgSrc, overlayText, overlaySubText } = props;

  const [showOverlayText, setShowOverlayText] = useState<boolean>(false);
  const [showOverlaySubText, setShowOverlaySubText] = useState<boolean>(false);

  useEffect(() => {
    const textTimer = setTimeout(() => {
      setShowOverlayText(true);
    }, 500);
    const subTextTimer = setTimeout(() => {
      setShowOverlaySubText(true);
    }, 1000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(subTextTimer);
    };
  }, []);

  return (
    <Box
      backgroundImage={imgSrc}
      backgroundSize="cover"
      backgroundPosition="center"
      h={{ base: "70vh", lg: "60vh" }}
    >
      <Center w="100%" h="100%">
        <VStack
          textAlign="center"
          color="white"
          fontWeight="bold"
          pt={{ base: "16vh", lg: "12vh" }}
          px={8}
        >
          <ScaleFade in={showOverlayText}>
            <Text as="h1" fontSize={{ base: 52, sm: 64 }} wordBreak="break-word">
              {overlayText}
            </Text>
          </ScaleFade>

          <SlideFade in={showOverlaySubText}>
            <Text fontSize={{ base: 20, sm: 24 }}>{overlaySubText}</Text>
          </SlideFade>
        </VStack>
      </Center>
    </Box>
  );
};

export default Hero;
