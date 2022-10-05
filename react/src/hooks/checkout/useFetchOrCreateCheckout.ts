import client from "../../config/clients/shopify-buy";
import { LocalStorageConfig } from "../../config/const";

export const useFetchOrCreateCheckout = () => {
  const fetchOrCreateCheckout = async (): Promise<ShopifyBuy.Cart> => {
    const checkoutId = localStorage.getItem(LocalStorageConfig.CHECKOUT_ID_KEY);

    if (checkoutId) {
      const checkout = await client.checkout.fetch(checkoutId);
      console.log("checkout fetched.");

      if (!!checkout.completedAt) {
        console.log(`checkout completed at ${checkout.completedAt}.`);
      } else {
        return checkout;
      }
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
