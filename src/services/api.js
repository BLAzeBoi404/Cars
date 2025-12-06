// src/services/api.js

// База пусть будет пустой – сервер нам не нужен
export const API_BASE_URL = '';

// Немного фейковых данных
const fakeUser = {
  id: 1,
  name: 'Demo User',
  email: 'demo@example.com',
};

const fakeCars = [
  {
    id: 1,
    brand: 'Tesla',
    model: 'Model 3',
    price: 35000,
    year: 2021,
    mileage: 15000,
    image: '/images/cars/tesla-model-3.jpg', // подстрой под свои пути к картинкам
  },
  {
    id: 2,
    brand: 'BMW',
    model: 'M3',
    price: 42000,
    year: 2020,
    mileage: 22000,
    image: '/images/cars/bmw-m3.jpg',
  },
];

// Имитация задержки «сервера»
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Оставляем функцию, чтобы Pinia/стор не падал
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
};

// "Регистрация" – всегда успешная
export const registerUser = async (userData) => {
  await delay(500);
  return {
    data: {
      user: { ...fakeUser, ...userData, id: 1 },
      token: 'fake-token',
    },
  };
};

// "Логин" – тоже всегда успешный
export const loginUser = async (userData) => {
  await delay(500);
  return {
    data: {
      user: { ...fakeUser, ...userData, id: 1 },
      token: 'fake-token',
    },
  };
};

// Список объявлений
export const fetchListings = async () => {
  await delay(500);
  return { data: fakeCars };
};

// Конкретное объявление по id
export const fetchListingById = async (id) => {
  await delay(300);
  const car = fakeCars.find((c) => c.id === Number(id));
  if (!car) {
    throw new Error('Car not found');
  }
  return { data: car };
};
