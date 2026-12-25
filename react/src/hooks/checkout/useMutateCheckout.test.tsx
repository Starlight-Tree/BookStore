import { ChakraProvider } from "@chakra-ui/react";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { QueryClientProvider } from "react-query";
import LineItemQuantity from "../../components/organisms/cart/item/LineItemQuantity";
import LineItemRemoveButton from "../../components/organisms/cart/item/LineItemRemoveButton";
import queryClient from "../../config/clients/react-query";
import client from "../../config/clients/shopify-buy";
import { CheckoutProvider } from "../../providers/CheckoutContextProvider";
import { CheckoutMutableFlagProvider } from "../../providers/CheckoutMutableFlagProvider";

jest.mock("../../config/clients/shopify-buy", () => ({
  __esModule: true,
  default: {
    checkout: {
      create: jest.fn(),
      updateLineItems: jest.fn(),
      removeLineItems: jest.fn(),
    },
  },
}));

const checkoutApi = client.checkout as jest.Mocked<typeof client.checkout>;
const item = { id: "item-1", title: "本", quantity: 1 } as ShopifyBuy.LineItem;

const renderCart = async () => {
  render(
    <ChakraProvider>
      <QueryClientProvider client={queryClient}>
        <CheckoutMutableFlagProvider>
          <CheckoutProvider>
            <LineItemQuantity item={item} />
            <LineItemRemoveButton item={item} />
          </CheckoutProvider>
        </CheckoutMutableFlagProvider>
      </QueryClientProvider>
    </ChakraProvider>
  );
  await waitFor(() => expect(screen.getByRole("combobox")).toBeEnabled());
};

beforeEach(() => {
  localStorage.clear();
  queryClient.clear();
  checkoutApi.create.mockResolvedValue({
    id: "checkout-1",
  } as ShopifyBuy.Cart);
});

test("数量の変更に失敗しても、知らせを出して元の数量に戻し、続けて操作できる", async () => {
  checkoutApi.updateLineItems.mockRejectedValue(new Error("offline"));
  await renderCart();

  fireEvent.change(screen.getByRole("combobox"), { target: { value: "3" } });

  expect(await screen.findByText("更新に失敗しました")).toBeInTheDocument();
  await waitFor(() => expect(screen.getByRole("combobox")).toBeEnabled());
  expect(screen.getByRole("combobox")).toHaveValue("1");
});

test("削除に失敗しても、知らせを出して、続けて操作できる", async () => {
  checkoutApi.removeLineItems.mockRejectedValue(new Error("offline"));
  await renderCart();

  fireEvent.click(screen.getByRole("button", { name: "本を削除する" }));

  expect(await screen.findByText("削除に失敗しました")).toBeInTheDocument();
  await waitFor(() =>
    expect(screen.getByRole("button", { name: "本を削除する" })).toBeEnabled()
  );
});
