import { useEffect, useState } from 'react';
import { Dices, Settings, History, Users } from 'lucide-react';
import * as supabaseService from '../lib/supabaseService';
import FestivalLogo from '../components/FestivalLogo';
import BackgroundAnimation from '../components/BackgroundAnimation';
import NumberHistory from '../components/NumberHistory';
import ConnectionStatus from '../components/ConnectionStatus';
import SyncStatus from '../components/SyncStatus';
import LoginModal from '../components/LoginModal';
import { useSound } from '../hooks/useSound';
import { useDrawnNumbers } from '../hooks/useDrawnNumbers';
import { useSession } from '../hooks/useSession';

export default function ControlPage() {
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastNumber, setLastNumber] = useState<number | null>(null);
  const [minNumber, setMinNumber] = useState(1);
  const [maxNumber, setMaxNumber] = useState(100);
  const [showSettings, setShowSettings] = useState(false);
  const [eventName, setEventName] = useState('SorteKids Event');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const { playSound } = useSound();
  const { 
    drawnNumbers, 
    addNumber, 
    clearNumbers, 
    getCount,
    hasAvailableNumbers,
    generateUniqueNumber
  } = useDrawnNumbers();
  const { sessionCode, login, logout } = useSession();

  useEffect(() => {
    console.log('[ControlPage] Initializing with local service...');
    
    let sessionId: string;
    
    const initializeConnection = async () => {
      try {
        // Initialize Supabase connection
        console.log('[ControlPage] Step 1: Connecting to Supabase...');
        supabaseService.connect();
        
        console.log('[ControlPage] Step 2: Getting session ID...');
        sessionId = supabaseService.getSessionId();
        console.log('[ControlPage] Session ID:', sessionId);

        console.log('[ControlPage] Step 3: Loading config...');
        const config = await supabaseService.getConfig();
        console.log('[ControlPage] Config loaded:', config);
        setMinNumber(config.min_number);
        setMaxNumber(config.max_number);
        setEventName(config.event_name);

        console.log('[ControlPage] Step 4: Loading last draw...');
        const draws = await supabaseService.getDraws(sessionId);
        console.log('[ControlPage] Draws loaded:', draws.length);
        if (draws.length > 0) {
          setLastNumber(draws[0].number);
        }
        
        console.log('[ControlPage] ✅ Initialization complete!');
        setIsLoading(false);
      } catch (err: any) {
        console.error('[ControlPage] ❌ Error initializing:', err);
        console.error('[ControlPage] Error details:', err.message, err.stack);
        // Don't block the page, just show as not connected
        sessionId = supabaseService.getSessionId(); // Try to get session anyway
        setIsLoading(false);
        // Continue to set up listeners anyway
      }
    };

    // Call the async function
    initializeConnection();

    // Listen for events from other tabs
    const handleNewDraw = (draw: supabaseService.LotteryDraw) => {
      if (draw.session_id === sessionId) {
        console.log('[ControlPage] Received new draw:', draw);
        setLastNumber(draw.number);
      }
    };

    const handleConfigUpdate = (config: supabaseService.LotteryConfig) => {
      console.log('[ControlPage] Config updated:', config);
      setMinNumber(config.min_number);
      setMaxNumber(config.max_number);
      setEventName(config.event_name);
    };

          // Check connection status periodically
          const checkConnection = async () => {
            const isConnected = supabaseService.isConnected();
            if (!isConnected) {
              // Test server connectivity
              const serverReachable = supabaseService.isAvailable();
              console.log('[ControlPage] Server reachable:', serverReachable);
            }
            console.log('[ControlPage] Connection status:', isConnected ? 'connected' : 'disconnected');
          };

          // Check connection status every 2 seconds
          const connectionInterval = setInterval(checkConnection, 2000);
          checkConnection(); // Check immediately

    supabaseService.on('newDraw', handleNewDraw);
    supabaseService.on('configUpdated', handleConfigUpdate);

    return () => {
      console.log('[ControlPage] Cleaning up');
      clearInterval(connectionInterval);
      supabaseService.off('newDraw', handleNewDraw);
      supabaseService.off('configUpdated', handleConfigUpdate);
    };
  }, []);

  const handleDraw = async () => {
    if (isDrawing) return;

    // Validate range
    if (minNumber >= maxNumber) {
      setError('Número mínimo deve ser menor que o máximo');
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (minNumber < 1 || maxNumber < 1) {
      setError('Números devem ser positivos');
      setTimeout(() => setError(null), 3000);
      return;
    }

    // Verifica se ainda há números disponíveis
    if (!hasAvailableNumbers(minNumber, maxNumber)) {
      setError('Todos os números já foram sorteados! Limpe o histórico para continuar.');
      setTimeout(() => setError(null), 5000);
      return;
    }

    playSound('click');
    setIsDrawing(true);
    setError(null);

    if ('vibrate' in navigator) {
      navigator.vibrate(200);
    }

    // Gera número único diretamente
    const uniqueNumber = generateUniqueNumber(minNumber, maxNumber);
    if (uniqueNumber !== null) {
      try {
        // Adiciona o número ao histórico local
        const success = addNumber(uniqueNumber);
        
        if (success) {
          setLastNumber(uniqueNumber);
          playSound('reveal');
          
          // Envia para o servidor se conectado
          const sessionId = supabaseService.getSessionId();
          try {
            await supabaseService.sendSpecificNumber(uniqueNumber, sessionId);
          } catch (error) {
            console.log('Server not available, using local only');
          }
        } else {
          setError('Erro ao salvar número no histórico');
          setTimeout(() => setError(null), 3000);
        }
      } catch (error: any) {
        console.error('[ControlPage] Error saving number:', error);
        setError(error.message || 'Erro ao salvar número');
        setTimeout(() => setError(null), 3000);
      }
    } else {
      setError('Todos os números já foram sorteados! Limpe o histórico para continuar.');
      setTimeout(() => setError(null), 5000);
    }

    setTimeout(() => {
      setIsDrawing(false);
    }, 1000);
  };

  const handleSaveSettings = async () => {
    // Validate settings
    if (minNumber >= maxNumber) {
      setError('Número mínimo deve ser menor que o máximo');
      setTimeout(() => setError(null), 3000);
      return;
    }

    try {
      await supabaseService.updateConfig({
        min_number: minNumber,
        max_number: maxNumber,
        event_name: eventName
      });
      setShowSettings(false);
      setError(null);
    } catch (error) {
      console.error('[ControlPage] Error saving settings:', error);
      setError('Erro ao salvar configurações');
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleClearHistory = async () => {
    clearNumbers();
    setLastNumber(null);
    setShowHistory(false);
    playSound('success');
    
    // Limpa também no servidor se conectado
    try {
      const sessionId = supabaseService.getSessionId();
      await supabaseService.clearDraws(sessionId);
    } catch (error) {
      console.log('Server not available, using local only');
    }
  };

  const handleOpenHistory = () => {
    setShowHistory(true);
    playSound('click');
  };

  const handleLogin = (code: string) => {
    login(code);
    setShowLogin(false);
    playSound('success');
  };

  const handleLogout = () => {
    logout();
    playSound('click');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#e42515] flex flex-col items-center justify-center p-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mb-4"></div>
          <p className="text-2xl text-white font-bold">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e42515] flex flex-col items-center justify-center p-4 relative">
      <BackgroundAnimation />
      <NumberHistory
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        drawnNumbers={drawnNumbers}
        onClearHistory={handleClearHistory}
      />
      {showSettings && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Configurações
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Evento
                </label>
                <input
                  type="text"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número Mínimo
                </label>
                <input
                  type="number"
                  value={minNumber}
                  onChange={(e) => setMinNumber(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número Máximo
                </label>
                <input
                  type="number"
                  value={maxNumber}
                  onChange={(e) => setMaxNumber(parseInt(e.target.value) || 100)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSaveSettings}
                className="flex-1 bg-gradient-to-r from-blue-500 to-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Salvar
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all"
              >
                Cancelar
              </button>
            </div>

            <button
              onClick={handleClearHistory}
              className="w-full mt-4 bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600 transition-all"
            >
              Limpar Histórico
            </button>
          </div>
        </div>
      )}

      <div className="text-center mb-8 relative z-10">
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all"
          >
            <Settings className="w-6 h-6 text-[#00139E]" />
          </button>
          <button
            onClick={handleOpenHistory}
            className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all"
          >
            <History className="w-6 h-6 text-[#00139E]" />
          </button>
          <button
            onClick={() => setShowLogin(true)}
            className="bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-all"
            title="Conectar Sessão"
          >
            <Users className="w-6 h-6 text-[#00139E]" />
          </button>
        </div>
        <FestivalLogo />
        
                {/* Connection Status Indicator */}
                <div className="mt-4 flex items-center justify-center">
                  <ConnectionStatus className="text-white" />
                </div>
                
                {/* Sync Status Indicator */}
                <div className="mt-2 flex items-center justify-center">
                  <SyncStatus className="text-white" />
                </div>
        
        {/* Session Status */}
        {sessionCode && (
          <div className="mt-2 text-white text-sm">
            <p>Sessão: {sessionCode}</p>
            <button
              onClick={handleLogout}
              className="text-xs underline hover:no-underline"
            >
              Desconectar
            </button>
          </div>
        )}
        
        {/* Statistics */}
        <div className="mt-2 text-white text-sm">
          <p>Números sorteados: {getCount()}</p>
        </div>
      </div>

      {/* Error Message - Non-blocking */}
      {error && (
        <div className="bg-red-500/90 text-white px-4 py-2 rounded-lg text-sm mb-4 max-w-md relative z-10">
          ⚠️ {error}
        </div>
      )}

      {lastNumber !== null && (
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 relative z-10">
          <p className="text-sm text-gray-600 mb-1">Último número sorteado:</p>
          <p className="text-5xl font-bold text-[#00139E]">
            {lastNumber}
          </p>
        </div>
      )}

      <button
        onClick={handleDraw}
        disabled={isDrawing}
        className={`
          w-full max-w-md aspect-square rounded-3xl
          bg-[#00139E]
          text-white font-bold text-4xl
          shadow-2xl
          flex flex-col items-center justify-center gap-4
          transition-all duration-300
          relative z-10
          ${isDrawing ? 'scale-95 opacity-80' : 'hover:scale-105 active:scale-95'}
          disabled:cursor-not-allowed
          border-4 border-[#fbb62c]
        `}
        style={{ fontFamily: 'Poppins, sans-serif' }}
      >
        <Dices className="w-20 h-20" />
        <span>{isDrawing ? 'Sorteando...' : 'SORTEAR'}</span>
        <span className="text-lg font-normal">
          {minNumber} - {maxNumber}
        </span>
        <span className="text-sm font-normal opacity-80">
          Únicos: {getCount()}/{maxNumber - minNumber + 1}
        </span>
      </button>

      <div className="mt-8 text-white text-center">
        <p className="text-sm">
          Toque no botão para sortear um número
        </p>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}
