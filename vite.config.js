import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        'about': resolve(__dirname, 'about.html'),
        'contact': resolve(__dirname, 'contact.html'),
        'cookie-policy': resolve(__dirname, 'cookie-policy.html'),
        'disclaimer': resolve(__dirname, 'disclaimer.html'),
        'emaar-v2': resolve(__dirname, 'emaar-v2.html'),
        'emaar-v3': resolve(__dirname, 'emaar-v3.html'),
        'emaar-v4': resolve(__dirname, 'emaar-v4.html'),
        'emaar': resolve(__dirname, 'emaar.html'),
        'index': resolve(__dirname, 'index.html'),
        'privacy': resolve(__dirname, 'privacy.html'),
        'services': resolve(__dirname, 'services.html'),
        'terms': resolve(__dirname, 'terms.html'),
        'thank-you': resolve(__dirname, 'thank-you.html'),
      }
    }
  }
});
