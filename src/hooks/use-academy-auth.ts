
'use client';

import { useState, useEffect, useCallback } from 'react';

const AUTH_KEY = 'focuslinks-academy-id';

export function useAcademyAuth() {
  const [academyId, setAcademyId] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);

  const checkAuth = useCallback(() => {
    const storedId = localStorage.getItem(AUTH_KEY);
    if (storedId && storedId.trim().length >= 4) {
      setAcademyId(storedId);
      setIsVerified(true);
    } else {
      setAcademyId(null);
      setIsVerified(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
    window.addEventListener('academy-auth-update', checkAuth);
    return () => window.removeEventListener('academy-auth-update', checkAuth);
  }, [checkAuth]);

  const verify = (id: string) => {
    if (id.trim().length >= 4) {
      localStorage.setItem(AUTH_KEY, id);
      window.dispatchEvent(new Event('academy-auth-update'));
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    window.dispatchEvent(new Event('academy-auth-update'));
  };

  return { academyId, isVerified, verify, logout };
}
