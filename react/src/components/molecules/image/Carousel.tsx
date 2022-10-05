import { ArrowLeftIcon, ArrowRightIcon } from "@chakra-ui/icons";
import {
  Box,
  Center,
  Grid,
  GridItem,
  IconButton,
  Image,
  Show,
  Stack,
} from "@chakra-ui/react";
import React from "react";
import { usePickFromList } from "../../../hooks/usePickFromList";

type Props = {
  srcList: string[];
};

const Carousel = (props: Props) => {
  const { srcList } = props;
  const { picked: pickedSrc, pick: pickSrc } = usePickFromList<string>(srcList);

  return (
    <Stack>
      <Box pos="relative" bg="gray.800">
        <Center>
          <Image
            w="100%"
            maxH={{ base: "50vh", lg: "auto" }}
            objectFit="contain"
            src={pickedSrc}
          />
        </Center>
        <Box pos="absolute" top="50%" left={0}>
          <IconButton
            aria-label="前の画像"
            icon={<ArrowLeftIcon />}
            onClick={() => pickSrc("PREV")}
          />
        </Box>
        <Box pos="absolute" top="50%" right={0}>
          <IconButton
            aria-label="次の画像"
            icon={<ArrowRightIcon />}
            onClick={() => pickSrc("NEXT")}
          />
        </Box>
      </Box>

      <Show above="lg">
        <Grid templateColumns="repeat(3, 1fr)" gap={4}>
          {srcList.map((src, index) => {
            return (
              <GridItem
                key={index}
                filter="auto"
                brightness={src === pickedSrc ? "none" : "40%"}
                cursor="pointer"
                _hover={{ opacity: 0.8 }}
                onClick={() => pickSrc(index)}
              >
                <Image src={src} />
              </GridItem>
            );
          })}
        </Grid>
      </Show>
    </Stack>
  );
};

export default Carousel;
