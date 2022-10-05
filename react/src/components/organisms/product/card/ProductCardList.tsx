import { Center, Grid } from "@chakra-ui/react";
import React from "react";
import { useFetchAllProducts } from "../../../../hooks/product/useFetchAllProducts";
import Loading from "../../../molecules/Loading";
import ProductCard from "./ProductCard";

const ProductCardList = () => {
  const { products, isLoading, isError } = useFetchAllProducts();

  if (isLoading) return <Loading />;

  if (isError) return <Center>商品の読み込みに失敗しました。</Center>;

  return (
    <Grid
      templateColumns={{
        base: "1fr",
        sm: "repeat(1, 1fr)",
        md: "repeat(2, 1fr)",
        lg: "repeat(3, 1fr)",
        xl: "repeat(4, 1fr)",
      }}
      gap={4}
      alignItems={"stretch"}
    >
      {!!products &&
        products.map((product) => (
          <ProductCard key={product.handle} product={product} />
        ))}
    </Grid>
  );
};

export default ProductCardList;
