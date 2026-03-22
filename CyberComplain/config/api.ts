import { Platform } from 'react-native';

// API Configuration
// For Android emulator: 10.0.2.2 is a special alias for host machine's localhost
// For physical device: use your computer's WiFi IP address
// When deployed: change to your production URL

const getBaseUrl = () => {
  if (__DEV__) {
    // In development, use your machine's WiFi IP so physical devices can connect
    // Run 'ipconfig' and look for "Wireless LAN adapter Wi-Fi" → IPv4 Address
    const LOCAL_IP = '192.168.0.102';

    if (Platform.OS === 'android') {
      return `http://${LOCAL_IP}:3000`;
    }
    return 'http://localhost:3000';
  }
  // Production URL - update when deployed
  return 'http://localhost:3000';
};

export const API_BASE_URL = getBaseUrl();
export const API_ENDPOINTS = {
  SEND_REPORT: `${API_BASE_URL}/api/send-report`,
};
