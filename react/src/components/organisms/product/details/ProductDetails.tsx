import { Center, VStack } from "@chakra-ui/react";
import React from "react";
import { useFetchProduct } from "../../../../hooks/product/useFetchProduct";
import TwoColumnLayout from "../../../atoms/layout/TwoColumnLayout";
import Carousel from "../../../molecules/image/Carousel";
import Loading from "../../../molecules/Loading";
import Seo from "../../../molecules/meta/Seo";
import ProductForm from "./ProductForm";
import ProductInfo from "./ProductInfo";

type Props = {
  handle: string;
};

const ProductDetails = (props: Props) => {
  const { handle } = props;
  const { product, isLoading, isError } = useFetchProduct(handle);

  if (isLoading) return <Loading />;

  if (isError || !product) return <Center>商品が見つかりません。</Center>;

  return (
    <>
      <Seo title={product.title} description={product.description} />

      <TwoColumnLayout above="lg">
        <Carousel srcList={product.images.map((img) => img.src)} />
        <VStack p={8} spacing={4}>
          <ProductInfo product={product} />
          <ProductForm product={product} />
        </VStack>
      </TwoColumnLayout>
    </>
  );
};

export default ProductDetails;
