import { useQuery } from "react-query";
import client from "../../config/clients/shopify-buy";

export const useFetchProduct = (handle: string = "") => {
  const fetchProductByHandle = () => client.product.fetchByHandle(handle);

  const {
    isLoading,
    isError,
    data: product,
  } = useQuery<ShopifyBuy.Product, Error>(
    ["product", handle],
    fetchProductByHandle
  );

  return { isLoading, isError, product };
};
