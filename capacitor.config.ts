import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lovable.rubyswiftsend',
  appName: 'ruby-swift-send',
  webDir: 'dist'
  // Comentado para usar archivos locales en el dispositivo
  // server: {
  //   url: 'https://82e0a7dd-704c-47b9-aa7a-c29de369c95e.lovableproject.com?forceHideBadge=true',
  //   cleartext: true
  // }
};

export default config;
