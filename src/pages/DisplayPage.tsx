import { useEffect, useState } from 'react';
import * as supabaseService from '../lib/supabaseService';
import FestivalLogo from '../components/FestivalLogo';
import BackgroundAnimation from '../components/BackgroundAnimation';
import ConfettiEffect from '../components/ConfettiEffect';
import SuspenseAnimation from '../components/SuspenseAnimation';
import ConnectionStatus from '../components/ConnectionStatus';
import SyncStatus from '../components/SyncStatus';
import LoginModal from '../components/LoginModal';
import { useSound } from '../hooks/useSound';
import { useDrawnNumbers } from '../hooks/useDrawnNumbers';
import { useSession } from '../hooks/useSession';

export default function DisplayPage() {
  const [currentNumber, setCurrentNumber] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showSuspense, setShowSuspense] = useState(false);
  const [pendingNumber, setPendingNumber] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const { playSound } = useSound();
  const { drawnNumbers, addNumber } = useDrawnNumbers();
  const { sessionCode, login, logout } = useSession();

  const handleSuspenseComplete = () => {
    console.log('[DisplayPage] ===== SUSPENSE COMPLETE =====');
    console.log('[DisplayPage] Pending number:', pendingNumber);
    console.log('[DisplayPage] Current showSuspense state:', showSuspense);
    
    // Reset suspense first
    setShowSuspense(false);
    console.log('[DisplayPage] Set showSuspense to false');
    
    if (pendingNumber !== null) {
      console.log('[DisplayPage] Processing number:', pendingNumber);
      
      // Adiciona o número ao histórico local
      addNumber(pendingNumber);
      console.log('[DisplayPage] Number added to local storage');
      
      // Revela o número com efeitos
      setCurrentNumber(pendingNumber);
      setIsAnimating(true);
      setShowConfetti(true);
      playSound('reveal'); // Som de revelação
      console.log('[DisplayPage] Number revealed with effects');
      
      // Atualiza o histórico local para exibição
      setHistory(prev => {
        console.log('[DisplayPage] Previous history:', prev.length, 'numbers');
        
        // Se o número já é o primeiro, não precisa atualizar
        if (prev.length > 0 && prev[0] === pendingNumber) {
          console.log('[DisplayPage] Number already at top, no update needed');
          return prev;
        }
        
        // Remove o número se já existir para evitar duplicatas
        const filtered = prev.filter(num => num !== pendingNumber);
        // Adiciona o novo número no início e mantém exatamente 10 números
        const newHistory = [pendingNumber, ...filtered];
        // Garante que sempre temos no máximo 10 números
        const finalHistory = newHistory.slice(0, 10);
        console.log('[DisplayPage] New history:', finalHistory.length, 'numbers:', finalHistory);
        return finalHistory;
      });
      
      setTimeout(() => {
        setIsAnimating(false);
        console.log('[DisplayPage] Animation finished');
      }, 1000);
      
      setPendingNumber(null);
      console.log('[DisplayPage] Pending number cleared');
    }
    
    console.log('[DisplayPage] ===== SUSPENSE COMPLETE END =====');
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

  useEffect(() => {
    console.log('[DisplayPage] Initializing with local service...');
    
    let sessionId: string;
    
    const initializeConnection = async () => {
      try {
        // Initialize socket connection
        supabaseService.connect();
        
        sessionId = supabaseService.getSessionId();
    console.log('[DisplayPage] Session ID:', sessionId);

        // Load initial config
        await supabaseService.getConfig();

        // Load initial history from localStorage
        if (drawnNumbers.length > 0) {
          // Carrega os últimos 10 números do localStorage
          const recentNumbers = drawnNumbers.slice(-10).reverse();
          setHistory(recentNumbers);
          setCurrentNumber(drawnNumbers[drawnNumbers.length - 1]);
          console.log('[DisplayPage] Initial history loaded from localStorage:', recentNumbers.length, 'numbers');
        }
        
        setIsLoading(false);
      } catch (err: any) {
        console.error('[DisplayPage] Error initializing:', err);
        console.error('[DisplayPage] Error details:', err.message, err.stack);
        // Don't block the page, just show as not connected
        sessionId = supabaseService.getSessionId(); // Try to get session anyway
        setIsLoading(false);
        // Continue to set up listeners anyway
      }
    };

    // Call the async function
    initializeConnection();

    // Listen for new draws from other tabs
           const handleNewDraw = (draw: supabaseService.LotteryDraw) => {
             console.log('[DisplayPage] ===== NEW DRAW EVENT RECEIVED =====');
             console.log('[DisplayPage] Received draw event:', draw);
             console.log('[DisplayPage] Current sessionId:', sessionId);
             console.log('[DisplayPage] Draw sessionId:', draw.session_id);
             console.log('[DisplayPage] Session match:', draw.session_id === sessionId);
             console.log('[DisplayPage] Draw number:', draw.number);
             console.log('[DisplayPage] Draw timestamp:', draw.drawn_at);
             console.log('[DisplayPage] Draw ID:', draw.id);
             console.log('[DisplayPage] Current number state:', currentNumber);
             console.log('[DisplayPage] Show suspense state:', showSuspense);
             console.log('[DisplayPage] Session code from localService:', supabaseService.getSessionCode());
             console.log('[DisplayPage] Generated session ID:', supabaseService.getSessionId());
             console.log('[DisplayPage] ======================================');
             
             if (draw.session_id === sessionId) {
               console.log('[DisplayPage] ✅ Processing new draw:', draw);
               
               // Adiciona o número ao histórico local
               const success = addNumber(draw.number);
               console.log('[DisplayPage] Number added to local storage:', success);
               
               // Inicia a animação de suspense
               setPendingNumber(draw.number);
               setShowSuspense(true);
               playSound('suspense'); // Som de suspense
               console.log('[DisplayPage] Suspense animation started');
               
               // A animação de suspense será finalizada pelo componente SuspenseAnimation
             } else {
               console.log('[DisplayPage] ❌ Ignoring draw - session mismatch');
               console.log('[DisplayPage] Expected:', sessionId, 'Got:', draw.session_id);
             }
           };

    const handleConfigUpdate = (config: supabaseService.LotteryConfig) => {
      console.log('[DisplayPage] Config updated:', config);
    };

    const handleInit = async () => {
      console.log('[DisplayPage] Received init data, refreshing history');
      // Recarrega o histórico quando há dados de inicialização
      const draws = await supabaseService.getDraws(sessionId);
      if (draws.length > 0) {
        const recentDraws = draws.slice(0, 10);
        const uniqueNumbers = recentDraws.map(d => d.number);
        setHistory(uniqueNumbers);
        setCurrentNumber(draws[0].number);
        console.log('[DisplayPage] History refreshed from init:', uniqueNumbers.length, 'numbers');
      }
    };

           const handleHistoryCleared = (data: { sessionId: string }) => {
             if (data.sessionId === sessionId) {
               console.log('[DisplayPage] History cleared');
               setHistory([]);
               setCurrentNumber(null);
               // O hook useDrawnNumbers já limpa o localStorage automaticamente
             }
           };


    console.log('[DisplayPage] Registering event listeners...');
    supabaseService.on('newDraw', handleNewDraw);
    supabaseService.on('configUpdated', handleConfigUpdate);
    supabaseService.on('historyCleared', handleHistoryCleared);
    console.log('[DisplayPage] Event listeners registered successfully');
    // supabaseService.on('init', handleInit); // Not needed for Supabase

    return () => {
      console.log('[DisplayPage] Cleaning up');
      supabaseService.off('newDraw', handleNewDraw);
      supabaseService.off('configUpdated', handleConfigUpdate);
      supabaseService.off('historyCleared', handleHistoryCleared);
      // supabaseService.off('init', handleInit); // Not needed for Supabase
    };
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-300 to-green-300 flex flex-col items-center justify-center p-8">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mb-4"></div>
          <p className="text-2xl text-white font-bold">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e42515] flex flex-col items-center justify-center p-8 relative">
      <BackgroundAnimation />
      <SuspenseAnimation 
        trigger={showSuspense} 
        onComplete={handleSuspenseComplete}
        duration={3}
      />
      <ConfettiEffect 
        trigger={showConfetti} 
        onComplete={() => setShowConfetti(false)}
        intensity="high"
      />
      <div className="text-center mb-12">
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
        
        {/* Login Button */}
        {!sessionCode && (
          <div className="mt-2">
            <button
              onClick={() => setShowLogin(true)}
              className="bg-white/20 text-white px-4 py-2 rounded-lg text-sm hover:bg-white/30 transition-colors"
            >
              Conectar Sessão
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-16 mb-12 min-w-[500px]">
        {currentNumber !== null ? (
          <div
            className={`text-center transition-all duration-500 ${
              isAnimating ? 'scale-150 rotate-12' : 'scale-100 rotate-0'
            }`}
          >
            <p className="text-3xl text-gray-600 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Número Sorteado
            </p>
            <div className="text-[180px] font-bold text-[#00139E] leading-none">
              {currentNumber}
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-4xl text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Aguardando sorteio...
            </p>
          </div>
        )}
      </div>

      {history.length > 0 && (
        <div className="bg-white/90 rounded-2xl shadow-lg p-6 max-w-4xl w-full">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Histórico de Sorteios
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {history.map((num, index) => (
              <div
                key={index}
                className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold shadow-md ${
                  index === 0
                    ? 'bg-[#00139E] text-white'
                    : 'bg-white text-[#00139E] border-2 border-[#fbb62c]'
                }`}
              >
                {num}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 text-white text-center">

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
