import { Center } from "@chakra-ui/react";
import React from "react";
import { useParams } from "react-router-dom";
import PageContentContainer from "../atoms/layout/PageContentContainer";
import StyledHeading from "../atoms/StyledHeading";
import ProductDetails from "../organisms/product/details/ProductDetails";

const Product = () => {
  const { handle } = useParams();

  if (!handle) return <Center>不正なリクエストです.</Center>;

  return (
    <PageContentContainer>
      <StyledHeading>商品情報</StyledHeading>
      <ProductDetails handle={handle} />
    </PageContentContainer>
  );
};

export default Product;
