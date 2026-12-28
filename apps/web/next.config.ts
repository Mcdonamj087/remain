import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  transpilePackages: ["@remain/ui", "react-native", "react-native-web"],
  webpack: (config) => {
    config.resolve.alias["react-native$"] = "react-native-web"
    return config
  }
}
export default nextConfig
