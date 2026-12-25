import { ChakraProvider } from "@chakra-ui/react";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import ColorModeIconButton from "../../components/atoms/iconButton/ColorModeIconButton";
import colorModeManager from "./colorModeManager";
import theme from "./theme";

const KEY = "chakra-ui-color-mode"; // Laravel 側の common.js と同じキー

const openStore = (os: "light" | "dark") => {
  window.matchMedia = jest.fn().mockReturnValue({
    matches: os === "dark",
    addEventListener: () => {},
    removeEventListener: () => {},
  });
  return render(
    <ChakraProvider theme={theme} colorModeManager={colorModeManager}>
      <ColorModeIconButton />
    </ChakraProvider>
  );
};

beforeEach(() => localStorage.clear());

test("開いただけでは色を保存せず、次に開いたときの OS の設定に従う", () => {
  openStore("light").unmount();
  expect(localStorage.getItem(KEY)).toBeNull();

  openStore("dark");
  expect(document.documentElement).toHaveAttribute("data-theme", "dark");
});

test("ボタンで選んだ色は保存し、次に開いたときも OS の設定より優先する", () => {
  const { unmount } = openStore("light");
  fireEvent.click(
    screen.getByRole("button", { name: "ダークモードに切り替える" })
  );
  expect(localStorage.getItem(KEY)).toBe("dark");
  unmount();

  openStore("light");
  expect(document.documentElement).toHaveAttribute("data-theme", "dark");
});
