'use client';

import { useState, useEffect, useCallback } from 'react';

const AUTH_KEY = 'focuslinks-academy-id';

export function useAcademyAuth() {
  const [academyId, setAcademyId] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);

  const checkAuth = useCallback(() => {
    if (typeof window === 'undefined') return;
    const storedId = localStorage.getItem(AUTH_KEY);
    // Flexible but professional check: starts with 'IN' or at least 6 chars
    if (storedId && (storedId.trim().toUpperCase().startsWith('IN') || storedId.trim().length >= 6)) {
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
    const cleanId = id.trim();
    // Support the professional format provided by the user (starts with IN)
    if (cleanId.toUpperCase().startsWith('IN') || cleanId.length >= 6) {
      localStorage.setItem(AUTH_KEY, cleanId);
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