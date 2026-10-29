import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    env: { DATABASE_URL: "file:./test.db" },
    fileParallelism: false, // test files share one database, so run them one at a time
    setupFiles: ["./vitest.setup.ts"],
  },
});
