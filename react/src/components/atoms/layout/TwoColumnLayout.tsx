import { Box, Flex, FlexProps } from "@chakra-ui/react";
import React from "react";

type Props = Omit<FlexProps, "flexDir" | "flexDirection" | "direction"> & {
  children: [React.ReactElement, React.ReactElement];
  above?: "base" | "sm" | "md" | "lg" | "xl";
};

// 画面幅が above 未満なら 1 列、above 以上なら 2 列
// https://chakra-ui.com/docs/styled-system/theming/theme#breakpoints
const TwoColumnLayout = (props: Props) => {
  const { children, above = "base", ...flexProps } = props;

  return (
    <>
      <Flex flexDir={{ base: "column", [above]: "row" }} gap={8} {...flexProps}>
        <Box w={{ base: "auto", lg: "40%" }}>{children[0]}</Box>
        <Box w={{ base: "auto", lg: "60%" }}>{children[1]}</Box>
      </Flex>
    </>
  );
};

export default TwoColumnLayout;
