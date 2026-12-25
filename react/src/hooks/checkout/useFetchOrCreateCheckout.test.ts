import client from "../../config/clients/shopify-buy";
import { LocalStorageConfig } from "../../config/const";
import { useFetchOrCreateCheckout } from "./useFetchOrCreateCheckout";

jest.mock("../../config/clients/shopify-buy", () => ({
  __esModule: true,
  default: { checkout: { fetch: jest.fn(), create: jest.fn() } },
}));

const checkoutApi = client.checkout as jest.Mocked<typeof client.checkout>;
const cart = (fields: object) => fields as ShopifyBuy.Cart;

beforeEach(() => {
  localStorage.setItem(LocalStorageConfig.CHECKOUT_ID_KEY, "old");
  checkoutApi.create.mockResolvedValue(cart({ id: "new" }));
});

test.each([
  ["Shopify 側で消えている", null],
  ["購入が完了している", cart({ id: "old", completedAt: "2026-12-01" })],
])("保存済みのカートが%sときは、作り直す", async (_, fetched) => {
  checkoutApi.fetch.mockResolvedValue(fetched as ShopifyBuy.Cart);

  const checkout = await useFetchOrCreateCheckout().fetchOrCreateCheckout();

  expect(checkout.id).toBe("new");
  expect(localStorage.getItem(LocalStorageConfig.CHECKOUT_ID_KEY)).toBe("new");
});

test("保存済みのカートが使えるときは、それを使う", async () => {
  checkoutApi.fetch.mockResolvedValue(cart({ id: "old", completedAt: null }));

  const checkout = await useFetchOrCreateCheckout().fetchOrCreateCheckout();

  expect(checkout.id).toBe("old");
});
