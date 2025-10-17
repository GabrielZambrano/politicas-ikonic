// Configuración de Firebase - Variables de entorno
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const FIREBASE_CONFIG = {
  apiKey: process.env.FIREBASE_API_KEY || "AIzaSyCKLLJy-LefLjtoNJbK_u0qzlEEfO3TmnQ",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "ikonic-48675.firebaseapp.com",
  projectId: process.env.FIREBASE_PROJECT_ID || "ikonic-48675",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "ikonic-48675.firebasestorage.app",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "253352656426",
  appId: process.env.FIREBASE_APP_ID || "1:253352656426:web:6a5da13c42487b7e26cd53",
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-D5PNEKYTM7"
  };

// Configuración de la empresa
const COMPANY_CONFIG = {
  name: process.env.COMPANY_NAME || "Ikonic",
  phone: process.env.COMPANY_PHONE || "+593961376600",
  email: process.env.COMPANY_EMAIL || "info@ikonic.com",
  address: process.env.COMPANY_ADDRESS || "Quito, Ecuador"
};

// Exportar configuración
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FIREBASE_CONFIG, COMPANY_CONFIG };
}
