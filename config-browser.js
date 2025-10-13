// Configuración de Firebase para navegador
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// ⚠️ IMPORTANTE: Para producción, considera usar un servidor que procese variables de entorno

// Configuración de Firebase
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCUTZiBz1KwdzY6NL6IE9wtm2OKVRx227U",
  authDomain: "servicetes-6b474.firebaseapp.com",
  projectId: "servicetes-6b474",
  storageBucket: "servicetes-6b474.firebasestorage.app",
  messagingSenderId: "49955890592",
  appId: "1:49955890592:web:f432ac165ced97613770c5",
  measurementId: "G-L4C46X7GJH"
};

// Configuración de la empresa
const COMPANY_CONFIG = {
  name: "Alotaxi",
  phone: "+59175762222",
  email: "info@alotaxi.com",
  address: "Potosí, Bolivia"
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
