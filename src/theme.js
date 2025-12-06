import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  config: {
    initialColorMode: "dark",
  },
  globalCss: {
    body: {
      bg: "gray.800",
    },
  },
});

export const system = createSystem(defaultConfig, config);
