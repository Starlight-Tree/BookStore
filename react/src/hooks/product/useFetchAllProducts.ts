import { useQuery } from "react-query";
import client from "../../config/clients/shopify-buy";

export const useFetchAllProducts = () => {
  const fetchAllProducts = () => client.product.fetchAll(50);

  const {
    isLoading,
    isError,
    data: products,
    error,
  } = useQuery<ShopifyBuy.Product[], Error>("products", fetchAllProducts);

  return { isLoading, isError, products, error };
};
