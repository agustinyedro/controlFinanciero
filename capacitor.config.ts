import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.asterisk.controlFinanciero",
  appName: "control-financiero",
  webDir: ".output/public",
  server: {
    androidScheme: "https",
    url: "http://localhost:3000", // Add this for dev
    cleartext: true,
  },
};

export default config;
