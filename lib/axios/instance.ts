import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://back-end-bantuin.vercel.app/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60 * 1000,
});

instance.interceptors.request.use(
  (request) => request,
  (error) => Promise.reject(error)
);

instance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default instance;
