import { localStorageManager } from "@chakra-ui/react";

// Chakra UI は、画面を開いただけでも、そのときの OS の色を set で保存する。保存した値は「選んだ色」として
// 扱われ、OS の設定に従わなくなるので、ここでは保存しない。保存は、ヘッダーのボタン（ColorModeIconButton）がする。
const colorModeManager: typeof localStorageManager = {
  ...localStorageManager,
  set: () => {},
};

export default colorModeManager;
