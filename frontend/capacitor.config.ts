import type { CapacitorConfig } from '@capacitor/cli';

// Only enable HTTP API access for local Android development. Keep this disabled
// by default so release builds continue to require secure HTTPS connections.
const allowLocalHttp = process.env.CAPACITOR_ALLOW_LOCAL_HTTP === 'true';

const config: CapacitorConfig = {
  appId: 'com.decostone.mms',
  appName: 'DecoStone Material Management System',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor',
    cleartext: allowLocalHttp,
  },
  android: {
    allowMixedContent: allowLocalHttp,
  },
};

export default config;
