import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';
import * as localService from '../lib/localService';

interface ConnectionStatusProps {
  className?: string;
}

export default function ConnectionStatus({ className = '' }: ConnectionStatusProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(true);
  const [serverURL, setServerURL] = useState('');

  useEffect(() => {
    const checkConnection = () => {
      const connected = localService.isConnected();
      setIsConnected(connected);
      setIsConnecting(false);
    };

    // Check immediately
    checkConnection();

    // Check every 2 seconds
    const interval = setInterval(checkConnection, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleReconnect = async () => {
    setIsConnecting(true);
    try {
      // Use force reconnect for better network change handling
      localService.forceReconnect();
      
      // Wait a bit for connection to establish
      setTimeout(() => {
        const connected = localService.isConnected();
        setIsConnected(connected);
        setIsConnecting(false);
      }, 2000);
    } catch (error) {
      console.error('Reconnection failed:', error);
      setIsConnecting(false);
    }
  };

  const getStatusColor = () => {
    if (isConnecting) return 'text-yellow-500';
    if (isConnected) return 'text-green-500';
    return 'text-red-500';
  };

  const getStatusText = () => {
    if (isConnecting) return 'Conectando...';
    if (isConnected) return 'Conectado';
    return 'Desconectado';
  };

  const getStatusIcon = () => {
    if (isConnecting) return <RefreshCw className="w-4 h-4 animate-spin" />;
    if (isConnected) return <Wifi className="w-4 h-4" />;
    return <WifiOff className="w-4 h-4" />;
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`flex items-center gap-1 ${getStatusColor()}`}>
        {getStatusIcon()}
        <span className="text-sm font-medium">
          {getStatusText()}
        </span>
      </div>
      
      {!isConnected && !isConnecting && (
        <button
          onClick={handleReconnect}
          className="p-1 hover:bg-white/20 rounded transition-colors"
          title="Tentar reconectar"
        >
          <RefreshCw className="w-3 h-3 text-white" />
        </button>
      )}
    </div>
  );
}
