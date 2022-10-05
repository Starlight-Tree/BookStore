import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  styles: {
    global: {
      body: {
        minWidth: "320px",
      },
    },
  },
  colors: {
    brand: "#0F8299",
  },
});

export default theme;
