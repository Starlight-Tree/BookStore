import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import React from "react";
import PageContentContainer from "../atoms/layout/PageContentContainer";
import StyledHeading from "../atoms/StyledHeading";
import Seo from "../molecules/meta/Seo";

const Guide = () => {
  return (
    <>
      <Seo title="お買い物ガイド" description="お買い物ガイドです。" />

      <PageContentContainer>
        <StyledHeading as="h1">お買い物ガイド</StyledHeading>

        <Stack>
          <Heading as="h2">Starlight Books について</Heading>
          <Box p={10}>
            <Text>説明説明説明説明説明説明説明説明説明説明</Text>
          </Box>
          <Heading as="h2">お支払い方法</Heading>
          <Box p={10}>
            <Text>説明説明説明説明説明説明説明説明説明説明</Text>
          </Box>
        </Stack>
      </PageContentContainer>
    </>
  );
};

export default Guide;
