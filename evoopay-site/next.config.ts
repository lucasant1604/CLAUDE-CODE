import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Gera HTML estatico em ./out — o servidor so precisa do nginx servindo a pasta.
  output: "export",
  trailingSlash: true,
};

export default config;
