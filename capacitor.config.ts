import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.nssunit393.app',
  appName: 'NSS Unit 393',
  webDir: 'public',
  android: {
    allowMixedContent: false,
    backgroundColor: '#07101f',
    // false: the custom input mode breaks Malayalam and Hindi keyboards.
    captureInput: false,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#07101f',
      showSpinner: false,
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#07101f',
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_nss',
      iconColor: '#0b1f55',
    },
  },
};

export default config;
