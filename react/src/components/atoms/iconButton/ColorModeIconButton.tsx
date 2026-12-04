import { MoonIcon, SunIcon } from "@chakra-ui/icons";
import { useColorMode } from "@chakra-ui/react";
import React from "react";
import StyledIconButton from "./StyledIconButton";

const ColorModeIconButton = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <StyledIconButton
      aria-label={
        isDark ? "ライトモードに切り替える" : "ダークモードに切り替える"
      }
      icon={isDark ? <SunIcon /> : <MoonIcon />}
      onClick={toggleColorMode}
    />
  );
};

export default ColorModeIconButton;
