import { useState, useEffect } from 'react';
import * as localService from '../lib/localService';

export function useSession() {
  const [sessionCode, setSessionCode] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Carrega sessão salva
    const savedSession = localStorage.getItem('sortekids_session');
    if (savedSession) {
      setSessionCode(savedSession);
      console.log('[useSession] Session loaded:', savedSession);
    }
    setIsLoading(false);
  }, []);

  const login = (code: string) => {
    console.log('[useSession] Logging in with code:', code);
    setSessionCode(code);
    localStorage.setItem('sortekids_session', code);
    
    // Atualiza a sessão no localService
    localService.setSessionCode(code);
    
    // Força reconexão com nova sessão
    localService.forceReconnect();
  };

  const logout = () => {
    console.log('[useSession] Logging out');
    setSessionCode(null);
    localStorage.removeItem('sortekids_session');
    localService.setSessionCode(null);
    localService.forceReconnect();
  };

  const checkConnection = () => {
    const connected = localService.isConnected();
    setIsConnected(connected);
    return connected;
  };

  // Verifica conexão periodicamente
  useEffect(() => {
    if (sessionCode) {
      const interval = setInterval(() => {
        checkConnection();
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [sessionCode]);

  return {
    sessionCode,
    isConnected,
    isLoading,
    login,
    logout,
    checkConnection
  };
}

