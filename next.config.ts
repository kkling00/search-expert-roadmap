import type { NextConfig } from "next";
import { BASE } from "./src/lib/site.ts";

const config: NextConfig = {
  output: "export",
  basePath: BASE,
  trailingSlash: true,
  reactStrictMode: true,
};
export default config;
