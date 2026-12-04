import { Text, VStack } from "@chakra-ui/react";
import React from "react";
import PageContentContainer from "../atoms/layout/PageContentContainer";
import StyledHeading from "../atoms/StyledHeading";
import Hero from "../molecules/image/Hero";
import ProductCardList from "../organisms/product/card/ProductCardList";

const Home = () => {
  return (
    <>
      <Hero
        imgSrc="http://placekitten.com/1600/900"
        overlayText="Starlight Books"
        overlaySubText="Starlight Books"
      />

      <PageContentContainer>
        <StyledHeading>商品一覧</StyledHeading>

        <VStack mb={8}>
          <Text>限定グッズや人気の書籍を特別価格で！</Text>
          <Text>Starlight Books 公式オンラインストア</Text>
        </VStack>

        <ProductCardList />
      </PageContentContainer>
    </>
  );
};

export default Home;
