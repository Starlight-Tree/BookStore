import { extendTheme, ThemeConfig } from "@chakra-ui/react";

// 色モードは OS の設定に従い、ヘッダーのボタンで切り替える。
// ボタンで選んだ値だけが localStorage の "chakra-ui-color-mode" に入り、Laravel 側の画面（common.js）も同じキーを読む。
const config: ThemeConfig = {
  initialColorMode: "system",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  styles: {
    global: {
      body: {
        minWidth: "320px",
      },
    },
  },
  semanticTokens: {
    colors: {
      brand: { default: "#0F8299", _dark: "#0C6B7D" },
      cardBg: { default: "gray.50", _dark: "gray.700" },
      subtleBorder: { default: "gray.200", _dark: "gray.600" },
    },
  },
});

export default theme;
