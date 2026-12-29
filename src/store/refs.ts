import { useStorage } from '@vueuse/core';
import useAsync from '@/hooks/useAsync';
import napcat from '@/api/napcat';
import { computed } from 'vue';

export const apiAddress = import.meta.env.VITE_API_BASE_URL ? computed({
  get: () => import.meta.env.VITE_API_BASE_URL,
  set: () => {
  },
}) : useStorage('napcatHttpApi', '');

export const token = import.meta.env.VITE_API_TOKEN ? computed({
  get: () => import.meta.env.VITE_API_TOKEN,
  set: () => {
  },
}) : useStorage('bearerToken', '');

export const myInfo = useAsync(() => {
  if (import.meta.env.VITE_VIEWER_ONLY) return null;
  if (!apiAddress.value)
    return null;
  // 显式读取 token，确保切换令牌时必定重新拉取登录信息
  void token.value;
  return napcat.getMe();
});
