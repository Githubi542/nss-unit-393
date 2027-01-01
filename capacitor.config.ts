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
    // The app hides the splash itself as soon as the opening animation can draw;
    // the duration is only a fallback.
    SplashScreen: {
      launchShowDuration: 2500,
      launchFadeOutDuration: 200,
      backgroundColor: '#07101f',
      showSpinner: false,
    },
    // DARK means light icons, for the dark strips behind the system bars.
    SystemBars: {
      insetsHandling: 'css',
      style: 'DARK',
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#06143b',
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_nss',
      iconColor: '#0b1f55',
    },
  },
};

export default config;
