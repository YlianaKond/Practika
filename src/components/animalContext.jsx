// src/components/animalContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

// Базовый URL API
const API_BASE_URL = 'https://pets.сделай.site/api';

// Создаем контекст
const AnimalContext = createContext();

// Хук для использования контекста
export const useAnimals = () => {
  const context = useContext(AnimalContext);
  if (!context) {
    throw new Error('useAnimals must be used within an AnimalProvider');
  }
  return context;
};

// Основная функция для запросов
const makeRequest = async (endpoint, method = 'GET', data = null, needsAuth = false) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  };
  
  // Добавляем токен если нужна авторизация
  if (needsAuth) {
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  const options = {
    method,
    headers,
  };
  
  if (data && (method === 'POST' || method === 'PATCH' || method === 'PUT')) {
    options.body = JSON.stringify(data);
  }
  
  try {
    const response = await fetch(url, options);
    
    if (response.status === 204) {
      return { success: true, data: null };
    }
    
    const result = await response.json();
    
    if (response.ok) {
      return { success: true, data: result.data || result };
    } else {
      let errorMessage = `Ошибка ${response.status}`;
      
      if (result.error) {
        if (typeof result.error === 'object') {
          errorMessage = result.error.message || JSON.stringify(result.error);
        } else {
          errorMessage = result.error;
        }
      } else if (result.message) {
        errorMessage = result.message;
      } else if (result.errors) {
        const firstError = Object.values(result.errors)[0];
        if (Array.isArray(firstError)) {
          errorMessage = firstError[0];
        } else {
          errorMessage = String(firstError);
        }
      }
      
      return { 
        success: false, 
        error: errorMessage
      };
    }
  } catch (error) {
    console.error(`Request error ${method} ${url}:`, error);
    return { 
      success: false, 
      error: `Сетевая ошибка: ${error.message}` 
    };
  }
};

// Провайдер контекста
export const AnimalProvider = ({ children }) => {
  const [animals, setAnimals] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Загрузка животных
  const fetchAnimals = async () => {
    setLoading(true);
    setError(null);
    
    const result = await makeRequest('/pets', 'GET');
    
    if (result.success) {
      const animalsData = result.data?.orders || [];
      setAnimals(animalsData);
    } else {
      setError(result.error);
      
      // Демо данные
      setAnimals([
        {
          id: 1,
          name: "Мурзик",
          kind: "кошка",
          district: "Центральный",
          description: "Рыжий кот, найден в парке.",
          date: "2024-01-15",
          photos: null,
          phone: "+7 (911) 123-45-67",
          email: "finder@example.com"
        },
        {
          id: 2,
          name: "Барсик",
          kind: "кошка", 
          district: "Приморский",
          description: "Черно-белый котенок.",
          date: "2024-01-10",
          photos: null,
          phone: "+7 (911) 234-56-78",
          email: "anna@example.com"
        }
      ]);
    }
    
    setLoading(false);
  };

  // Регистрация
  const registerUser = async (userData) => {
    setLoading(true);
    
    const registrationData = {
      name: userData.name,
      phone: userData.phone.replace(/\D/g, ''),
      email: userData.email,
      password: userData.password,
      password_confirmation: userData.password_confirmation,
      confirm: userData.confirm ? 1 : 0
    };
    
    const result = await makeRequest('/register', 'POST', registrationData);
    
    setLoading(false);
    
    if (result.success) {
      const loginResult = await loginUser({
        email: userData.email,
        password: userData.password,
        remember: true
      });
      
      return loginResult;
    }
    
    return result;
  };

  // Вход
  const loginUser = async (credentials) => {
    setLoading(true);
    
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          email: credentials.email,
          password: credentials.password
        })
      });
      
      const result = await response.json();
      
      if (response.ok) {
        const token = result.data?.token;
        let userInfo = null;
        
        if (token) {
          userInfo = {
            email: credentials.email,
            token: token,
            name: result.data.name || credentials.email.split('@')[0]
          };
          
          setUser(userInfo);
          
          if (credentials.remember) {
            localStorage.setItem('authToken', token);
            localStorage.setItem('userData', JSON.stringify(userInfo));
          } else {
            sessionStorage.setItem('authToken', token);
            sessionStorage.setItem('userData', JSON.stringify(userInfo));
          }
          
          await fetchAnimals();
        }
        
        return { success: true, user: userInfo };
      }
      
      let errorMessage = 'Неверный email или пароль';
      
      if (response.status === 401) {
        errorMessage = 'Неавторизован. Проверьте логин и пароль.';
      }
      
      if (result.error) {
        if (typeof result.error === 'object') {
          if (result.error.message) {
            errorMessage = result.error.message;
          }
        } else {
          errorMessage = result.error;
        }
      } else if (result.message) {
        errorMessage = result.message;
      }
      
      return { success: false, error: errorMessage };
      
    } catch (error) {
      console.error('Ошибка сети при входе:', error);
      return { 
        success: false, 
        error: 'Сетевая ошибка' 
      };
    } finally {
      setLoading(false);
    }
  };

  // Выход - ИСПРАВЛЕННАЯ ВЕРСИЯ
  const logoutUser = () => {
    console.log('Выход из системы...');
    
    // 1. Очищаем состояние
    setUser(null);
    setAnimals([]);
    
    // 2. Очищаем все хранилища
    localStorage.clear();
    sessionStorage.clear();
    
    // 3. Принудительно обновляем страницу
    setTimeout(() => {
      window.location.href = '/';
    }, 100);
    
    console.log('Выход выполнен');
  };

  // Добавление животного
  const addAnimal = async (animalData) => {
    setLoading(true);
    
    const formData = new FormData();
    
    formData.append('name', animalData.name);
    formData.append('phone', animalData.phone);
    formData.append('email', animalData.email);
    formData.append('kind', animalData.kind);
    formData.append('district', animalData.district);
    formData.append('description', animalData.description);
    
    if (animalData.mark) {
      formData.append('mark', animalData.mark);
    }
    
    if (animalData.photo1) {
      formData.append('photo1', animalData.photo1);
    }
    
    const token = user?.token || localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    
    try {
      const response = await fetch(`${API_BASE_URL}/pets`, {
        method: 'POST',
        headers: {
          'Authorization': token ? `Bearer ${token}` : '',
        },
        body: formData
      });
      
      const result = await response.json();
      
      if (response.ok) {
        await fetchAnimals();
        return { success: true, data: result.data };
      } else {
        let errorMessage = 'Ошибка добавления';
        if (result.error) {
          errorMessage = typeof result.error === 'object' ? JSON.stringify(result.error) : result.error;
        }
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Поиск животных
  const searchAnimals = async (district = '', kind = '') => {
    setLoading(true);
    
    const params = new URLSearchParams();
    if (district) params.append('district', district);
    if (kind) params.append('kind', kind);
    
    const queryString = params.toString();
    const url = queryString ? `/search?${queryString}` : '/search';
    
    const result = await makeRequest(url, 'GET');
    
    setLoading(false);
    
    if (result.success) {
      return { success: true, animals: result.data?.orders || [] };
    }
    
    return result;
  };

  // Загружаем данные при старте
  useEffect(() => {
    const savedToken = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    const savedUser = localStorage.getItem('userData') || sessionStorage.getItem('userData');
    
    if (savedUser && savedToken) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (err) {
        console.error('Ошибка загрузки пользователя:', err);
      }
    }
    
    fetchAnimals();
  }, []);

  const value = {
    animals,
    user,
    loading,
    error,
    setUser,
    registerUser,
    loginUser,
    logoutUser,
    addAnimal,
    searchAnimals,
    fetchAnimals,
  };

  return (
    <AnimalContext.Provider value={value}>
      {children}
    </AnimalContext.Provider>
  );
};

export default AnimalContext;