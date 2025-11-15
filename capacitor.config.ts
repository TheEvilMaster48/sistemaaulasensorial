import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aula.sensorial',
  appName: 'aula-sensorial',
  webDir: 'out', // ← Este es el cambio clave
  bundledWebRuntime: false,
  plugins: {
    SplashScreen: {
      launchShowDuration: 0
    }
  },
  server: {
    androidScheme: 'https'
  }
};

export default config;
