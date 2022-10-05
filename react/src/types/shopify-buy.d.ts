import "shopify-buy";

declare module "shopify-buy" {
  export interface Product {
    handle: string;
    productType: string;
    availableForSale: boolean;
    descriptionHtml: string;
  }

  export interface ProductResource {
    helpers: {
      variantForOptions: (
        product: Product,
        options: Record<string, string>
      ) => ProductVariant;
    };
  }

  export interface Cart {
    totalPrice: string;
  }

  export interface LineItem {
    variant: ProductVariant;
  }
}
