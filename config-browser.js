// Configuración de Firebase para navegador
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// ⚠️ IMPORTANTE: Para producción, considera usar un servidor que procese variables de entorno

// Configuración de Firebase
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCKLLJy-LefLjtoNJbK_u0qzlEEfO3TmnQ",
  authDomain: "ikonic-48675.firebaseapp.com",
  projectId: "ikonic-48675",
  storageBucket: "ikonic-48675.firebasestorage.app",
  messagingSenderId: "253352656426",
  appId: "1:253352656426:web:6a5da13c42487b7e26cd53",
  measurementId: "G-D5PNEKYTM7"
};

// Configuración de la empresa
const COMPANY_CONFIG = {
  name: "Ikonic",
  phone: "+593961376600",
  email: "info@ikonic.com",
  address: "Quito, Ecuador"
};

// Función para obtener configuración (permite override desde variables de entorno)
function getConfig() {
  // En el futuro, aquí podrías cargar desde un endpoint seguro del servidor
  return {
    firebase: FIREBASE_CONFIG,
    company: COMPANY_CONFIG
  };
}

// Función para validar configuración
function validateConfig() {
  const config = getConfig();
  
  // Validar que todas las credenciales de Firebase estén presentes
  const requiredFields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
  const missingFields = requiredFields.filter(field => !config.firebase[field]);
  
  if (missingFields.length > 0) {
    console.error('❌ Configuración de Firebase incompleta. Campos faltantes:', missingFields);
    return false;
  }
  
  console.log('✅ Configuración de Firebase válida');
  return true;
}

// Validar configuración al cargar
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    validateConfig();
  });
}
