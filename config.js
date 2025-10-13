// Configuración de Firebase - Variables de entorno
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const FIREBASE_CONFIG = {
  apiKey: process.env.FIREBASE_API_KEY || "AIzaSyCUTZiBz1KwdzY6NL6IE9wtm2OKVRx227U",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "servicetes-6b474.firebaseapp.com",
  projectId: process.env.FIREBASE_PROJECT_ID || "servicetes-6b474",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "servicetes-6b474.firebasestorage.app",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "49955890592",
  appId: process.env.FIREBASE_APP_ID || "1:49955890592:web:f432ac165ced97613770c5",
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-L4C46X7GJH"
  };

// Configuración de la empresa
const COMPANY_CONFIG = {
  name: process.env.COMPANY_NAME || "Alotaxi",
  phone: process.env.COMPANY_PHONE || "+59175762222",
  email: process.env.COMPANY_EMAIL || "info@alotaxi.com",
  address: process.env.COMPANY_ADDRESS || "Potosí, Bolivia"
};

// Exportar configuración
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FIREBASE_CONFIG, COMPANY_CONFIG };
}
