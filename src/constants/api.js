// src/config/api.js
const API_CONFIG = {
  // ЗАМЕНИТЕ НА СВОЙ HOST
  BASE_URL: 'http://pets.сделай.site/api',
  
  // Тестовые данные из теории
  TEST_CREDENTIALS: {
    phone: '89111234567',
    email: 'test@example.com', // Из теории нужно email!
    password: 'Password123'
  },
  
  endpoints: {
    // Главная
    SLIDER: '/pets/slider',
    SLIDER_EMPTY: '/pets/slider/empty',
    PETS: '/pets',
    SEARCH: '/search',
    SUBSCRIPTION: '/subscription',
    
    // Аутентификация
    REGISTER: '/register',
    LOGIN: '/login',
    
    // Пользователь
    USER: (id) => `/users/${id}`,
    USER_PHONE: (id) => `/users/${id}/phone`,
    USER_EMAIL: (id) => `/users/${id}/email`,
    USER_ORDERS: (id) => `/users/orders/${id}`,
    
    // Животные
    PET: (id) => `/pets/${id}`,
    PET_NEW: '/pets/new',
    
    // Быстрый поиск
    QUICK_SEARCH: '/search',
  }
};

export default API_CONFIG;