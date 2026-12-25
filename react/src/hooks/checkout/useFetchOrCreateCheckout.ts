import client from "../../config/clients/shopify-buy";
import { LocalStorageConfig } from "../../config/const";

export const useFetchOrCreateCheckout = () => {
  const fetchOrCreateCheckout = async (): Promise<ShopifyBuy.Cart> => {
    const checkoutId = localStorage.getItem(LocalStorageConfig.CHECKOUT_ID_KEY);

    if (checkoutId) {
      const checkout = await client.checkout.fetch(checkoutId);
      console.log("checkout fetched.");

      // 期限切れなどで Shopify 側から消えたカートは null になる。null か購入済みなら、下で作り直す
      if (checkout && !checkout.completedAt) return checkout;
    }

    const checkout = await client.checkout.create();
    localStorage.setItem(
      LocalStorageConfig.CHECKOUT_ID_KEY,
      String(checkout.id)
    );

    console.log("checkout created.");
    return checkout;
  };

  return { fetchOrCreateCheckout };
};
