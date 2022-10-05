import { Center, Spinner, Text, VStack } from "@chakra-ui/react";
import React from "react";

const Loading = () => {
  return (
    <Center>
      <VStack>
        <Spinner size="xl" />
        <Text color={"gray.500"}>Loading...</Text>
      </VStack>
    </Center>
  );
};

export default Loading;
