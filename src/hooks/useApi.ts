import { getAuth } from '@/auth';
import { useState, useCallback } from 'react';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface FetchOptions {
  method?: Method;
  body?: any;
  headers?: HeadersInit;
  withAuth?: boolean; // optional: default true
}

export function useApi<T = any>() {
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const request = useCallback(async (url: string, options: FetchOptions = {}) => {
    setLoading(true);
    setError(null);
    setData(null);

    const {
      method = 'GET',
      body,
      headers = {},
      withAuth = true,
    } = options;

    let token = '';
    if (withAuth) {
      token = getAuth()?.access_token || '';
    }

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(withAuth && token ? { Authorization: `Bearer ${token}` } : {}),
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result?.error || 'Unknown error');
      }
 
      setData(result);  
      return result;
    } catch (err: any) {
      console.error(err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { request, loading, error, data };
}
