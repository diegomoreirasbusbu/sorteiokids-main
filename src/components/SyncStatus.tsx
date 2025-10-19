import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';
import * as localService from '../lib/localService';

interface SyncStatusProps {
  className?: string;
}

export default function SyncStatus({ className = '' }: SyncStatusProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    const checkConnection = () => {
      const connected = localService.isConnected();
      setIsConnected(connected);
      
      if (connected) {
        setSyncError(null);
        setLastSync(new Date());
      }
    };

    // Check immediately
    checkConnection();

    // Check every 2 seconds
    const interval = setInterval(checkConnection, 2000);

    // Listen for sync events
    const handleStateSynced = () => {
      setIsSyncing(false);
      setLastSync(new Date());
      setSyncError(null);
    };

    const handleSyncError = (error: string) => {
      setIsSyncing(false);
      setSyncError(error);
    };

    localService.on('stateSynced', handleStateSynced);
    localService.on('syncError', handleSyncError);

    return () => {
      clearInterval(interval);
      localService.off('stateSynced', handleStateSynced);
      localService.off('syncError', handleSyncError);
    };
  }, []);

  const handleForceSync = async () => {
    setIsSyncing(true);
    setSyncError(null);
    
    try {
      await localService.connect();
      const connected = localService.isConnected();
      setIsConnected(connected);
      
      if (connected) {
        setLastSync(new Date());
      } else {
        setSyncError('Falha na conexão');
      }
    } catch (error) {
      setSyncError('Erro na sincronização');
    } finally {
      setIsSyncing(false);
    }
  };

  const getStatusColor = () => {
    if (syncError) return 'text-red-500';
    if (isSyncing) return 'text-yellow-500';
    if (isConnected) return 'text-green-500';
    return 'text-gray-500';
  };

  const getStatusText = () => {
    if (syncError) return 'Erro de sincronização';
    if (isSyncing) return 'Sincronizando...';
    if (isConnected) return 'Sincronizado';
    return 'Desconectado';
  };

  const getStatusIcon = () => {
    if (syncError) return <AlertCircle className="w-4 h-4" />;
    if (isSyncing) return <RefreshCw className="w-4 h-4 animate-spin" />;
    if (isConnected) return <CheckCircle className="w-4 h-4" />;
    return <WifiOff className="w-4 h-4" />;
  };

  const formatLastSync = () => {
    if (!lastSync) return '';
    const now = new Date();
    const diff = Math.floor((now.getTime() - lastSync.getTime()) / 1000);
    
    if (diff < 60) return `${diff}s atrás`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m atrás`;
    return `${Math.floor(diff / 3600)}h atrás`;
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`flex items-center gap-1 ${getStatusColor()}`}>
        {getStatusIcon()}
        <span className="text-sm font-medium">
          {getStatusText()}
        </span>
      </div>
      
      {lastSync && isConnected && (
        <span className="text-xs text-gray-400">
          {formatLastSync()}
        </span>
      )}
      
      {(!isConnected || syncError) && (
        <button
          onClick={handleForceSync}
          disabled={isSyncing}
          className="p-1 hover:bg-white/20 rounded transition-colors disabled:opacity-50"
          title="Forçar sincronização"
        >
          <RefreshCw className={`w-3 h-3 text-white ${isSyncing ? 'animate-spin' : ''}`} />
        </button>
      )}
    </div>
  );
}

