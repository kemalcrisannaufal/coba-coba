import instance from '@/lib/axios/instance';

const authServices = {
  login: (payload: { identifier: string; password: string }) =>
    instance.post('/auth/login', payload),
};

export default authServices;
