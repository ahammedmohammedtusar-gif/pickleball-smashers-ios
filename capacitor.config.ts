import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sssglobalsupply.pickleballsmashers',
  appName: 'Pickleball Smashers',
  webDir: 'www',
  backgroundColor: '#0d0620',
  server: { androidScheme: 'https' },
  ios: { contentInset: 'never', backgroundColor: '#0d0620' },
  android: { backgroundColor: '#0d0620' },
  experimental: {
    ios: {
      spm: {
        swiftToolsVersion: '6.1',
        packageOptions: { '@capacitor-firebase/authentication': { symlink: true } },
        packageTraits: { '@capacitor-firebase/authentication': ['Google', 'Facebook'] }
      }
    }
  },
  plugins: {
    SplashScreen: { launchShowDuration: 1500, launchAutoHide: true, backgroundColor: '#0d0620', showSpinner: false },
    StatusBar: { overlaysWebView: true, style: 'DARK' },
    FirebaseAuthentication: { skipNativeAuth: true, providers: ['google.com', 'apple.com', 'facebook.com'] }
  }
};

export default config;
