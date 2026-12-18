import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // The first run may download the in-memory MongoDB binary
    testTimeout: 600000,
    hookTimeout: 600000,
  },
});
