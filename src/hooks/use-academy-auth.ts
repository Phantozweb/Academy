'use client';

import { useState, useEffect, useCallback } from 'react';

const AUTH_KEY = 'focuslinks-academy-id';
const USER_DATA_KEY = 'focuslinks-academy-user-data';

export type MemberData = {
  timestamp: string;
  membershipId: string;
  name: string;
  email: string;
  whatsapp: number;
  linkedin: string;
  role: string;
  country: string;
  location?: string;
};

export function useAcademyAuth() {
  const [academyId, setAcademyId] = useState<string | null>(null);
  const [userData, setUserData] = useState<MemberData | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const checkAuth = useCallback(() => {
    if (typeof window === 'undefined') return;
    const storedId = localStorage.getItem(AUTH_KEY);
    const storedData = localStorage.getItem(USER_DATA_KEY);
    
    if (storedId && storedData) {
      setAcademyId(storedId);
      setUserData(JSON.parse(storedData));
      setIsVerified(true);
    } else {
      setAcademyId(null);
      setUserData(null);
      setIsVerified(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
    window.addEventListener('academy-auth-update', checkAuth);
    return () => window.removeEventListener('academy-auth-update', checkAuth);
  }, [checkAuth]);

  const verify = async (id: string) => {
    const cleanId = id.trim();
    if (!cleanId.toUpperCase().startsWith('IN')) return false;

    setIsLoading(true);
    try {
      const response = await fetch(`https://script.google.com/macros/s/AKfycbwLqpHCe2tZUHVvSk-qU53gnAwtEGroNMGgo8amfVsyypTMwKiMOeBgtT1DSRmoZMZNUQ/exec?membershipId=${cleanId}`);
      const result = await response.json();

      if (result.success && result.data) {
        localStorage.setItem(AUTH_KEY, cleanId);
        localStorage.setItem(USER_DATA_KEY, JSON.stringify(result.data));
        window.dispatchEvent(new Event('academy-auth-update'));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Verification failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(USER_DATA_KEY);
    window.dispatchEvent(new Event('academy-auth-update'));
  };

  return { academyId, userData, isVerified, isLoading, verify, logout };
}
