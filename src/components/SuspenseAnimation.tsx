import { useEffect, useState, useRef } from 'react';

interface SuspenseAnimationProps {
  trigger: boolean;
  onComplete: () => void;
  duration?: number;
}

export default function SuspenseAnimation({ trigger, onComplete, duration = 3 }: SuspenseAnimationProps) {
  const [countdown, setCountdown] = useState(0);
  const [showIcon, setShowIcon] = useState(false);
  const animationIdRef = useRef<number>(0);
  const currentAnimationIdRef = useRef<number>(0);

  useEffect(() => {
    // Gera um ID único para esta animação
    if (trigger) {
      const animationId = Date.now();
      
      // Se já há uma animação rodando, ignora
      if (currentAnimationIdRef.current !== 0) {
        console.log('[SuspenseAnimation] Animation already running, ignoring trigger');
        return;
      }
      
      console.log('[SuspenseAnimation] Starting animation with ID:', animationId);
      currentAnimationIdRef.current = animationId;
      animationIdRef.current = animationId;
      
      let count = duration;
      setCountdown(count);
      setShowIcon(false);
      
      // Função de contagem
      const doCountdown = () => {
        // Verifica se esta ainda é a animação atual
        if (animationIdRef.current !== animationId) {
          console.log('[SuspenseAnimation] Animation cancelled');
          return;
        }
        
        console.log('[SuspenseAnimation] Count:', count);
        
        if (count > 0) {
          // Aguarda 1 segundo antes de decrementar
          setTimeout(() => {
            count--;
            setCountdown(count);
            doCountdown();
          }, 1000);
        } else {
          // Mostra ícone
          console.log('[SuspenseAnimation] Showing icon');
          setShowIcon(true);
          
          // Finaliza após 1 segundo
          setTimeout(() => {
            // Verifica novamente se esta ainda é a animação atual
            if (animationIdRef.current !== animationId) {
              console.log('[SuspenseAnimation] Animation cancelled before complete');
              return;
            }
            
            console.log('[SuspenseAnimation] Animation complete');
            setShowIcon(false);
            setCountdown(0);
            currentAnimationIdRef.current = 0;
            onComplete();
          }, 1000);
        }
      };
      
      // Inicia a contagem imediatamente
      doCountdown();
    } else {
      // Quando trigger vira false, reseta
      if (currentAnimationIdRef.current !== 0) {
        console.log('[SuspenseAnimation] Trigger turned off, resetting');
        currentAnimationIdRef.current = 0;
        animationIdRef.current = 0;
        setCountdown(0);
        setShowIcon(false);
      }
    }
  }, [trigger, duration, onComplete]);

  // Não renderiza se não há animação ativa
  if (currentAnimationIdRef.current === 0 && countdown === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Efeito de suspense com círculos pulsantes */}
        <div className="relative mb-8">
          <div className="w-32 h-32 mx-auto relative">
            {/* Círculos concêntricos pulsantes */}
            <div className="absolute inset-0 rounded-full border-4 border-[#fbb62c] animate-ping"></div>
            <div className="absolute inset-2 rounded-full border-4 border-[#00139E] animate-ping" style={{ animationDelay: '0.2s' }}></div>
            <div className="absolute inset-4 rounded-full border-4 border-[#e42515] animate-ping" style={{ animationDelay: '0.4s' }}></div>
            
            {/* Círculo central */}
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[#fbb62c] to-[#e42515] flex items-center justify-center">
              <div className="text-white text-4xl font-bold animate-bounce">
                {showIcon ? '🎉' : (countdown > 0 ? countdown : '🎉')}
              </div>
            </div>
          </div>
        </div>

        {/* Texto de suspense */}
        <div className="text-white text-2xl font-bold mb-4 animate-pulse">
          {showIcon ? 'E o número é...' : (countdown > 0 ? 'Sorteando...' : 'E o número é...')}
        </div>

        {/* Efeito de partículas flutuantes */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-[#fbb62c] rounded-full animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>

        {/* Efeito de ondas sonoras */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border-2 border-white/30 animate-ping"
              style={{
                animationDelay: `${i * 0.5}s`,
                animationDuration: '2s'
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
