import { ChakraProvider } from "@chakra-ui/react";
import React from "react";
import { HelmetProvider } from "react-helmet-async";
import { QueryClientProvider } from "react-query";
import { ReactQueryDevtools } from "react-query/devtools";
import client from "./config/clients/react-query";
import colorModeManager from "./config/theme/colorModeManager";
import theme from "./config/theme/theme";
import { CartDisclosureProvider } from "./providers/CartDisclosureProvider";
import { CheckoutProvider } from "./providers/CheckoutContextProvider";
import { CheckoutMutableFlagProvider } from "./providers/CheckoutMutableFlagProvider";
import Router from "./router/Router";

const App = () => {
  return (
    <ChakraProvider theme={theme} colorModeManager={colorModeManager}>
      <HelmetProvider>
        <QueryClientProvider client={client}>
          <CheckoutMutableFlagProvider>
            <CheckoutProvider>
              <CartDisclosureProvider>
                <Router />
              </CartDisclosureProvider>
            </CheckoutProvider>
          </CheckoutMutableFlagProvider>
          <ReactQueryDevtools />
        </QueryClientProvider>
      </HelmetProvider>
    </ChakraProvider>
  );
};

export default App;
