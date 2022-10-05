import { useState } from "react";

export const useLineItemToAdd = (initalVariantId: string) => {
  const [lineItem, setLineItem] = useState<ShopifyBuy.LineItemToAdd>({
    variantId: initalVariantId,
    quantity: 1,
  });

  const setQuantity = (quantity: number) =>
    setLineItem({ ...lineItem, quantity });

  const setVariantId = (variantId: string) =>
    setLineItem({ ...lineItem, variantId });

  return { lineItem, setVariantId, setQuantity };
};
