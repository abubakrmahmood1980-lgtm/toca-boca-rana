import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tocabocarana.world',
  appName: 'Toca Boca Rana',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  },
  ios: {
    contentInset: 'never',
    allowsLinkPreview: false,
    scrollEnabled: false
  },
  android: {
    allowMixedContent: true,
    backgroundColor: '#7BD8F8'
  }
};

export default config;
