import React, { useEffect, useState } from 'react';
import { Dices } from 'lucide-react';

interface CounterAnimationProps {
  trigger: boolean;
  onComplete: (finalNumber: number) => void;
  onCancel: () => void;
  minNumber: number;
  maxNumber: number;
  generateUniqueNumber: (min: number, max: number) => number | null;
}

export default function CounterAnimation({ 
  trigger, 
  onComplete, 
  onCancel, 
  minNumber, 
  maxNumber,
  generateUniqueNumber
}: CounterAnimationProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [finalNumber, setFinalNumber] = useState<number | null>(null);

  useEffect(() => {
    if (trigger) {
      setIsVisible(true);
      setCurrentStep(0);
      setFinalNumber(null);
      
      // Sequência: 1, 2, 3, ícone de sorteio
      const steps = [1, 2, 3, 'dice'];
      let stepIndex = 0;
      
      const interval = setInterval(() => {
        if (stepIndex < steps.length) {
          setCurrentStep(stepIndex);
          stepIndex++;
        } else {
          // Gera o número final após mostrar o ícone
          const uniqueNumber = generateUniqueNumber(minNumber, maxNumber);
          if (uniqueNumber !== null) {
            setFinalNumber(uniqueNumber);
            clearInterval(interval);
            
            // Aguarda um pouco antes de chamar onComplete
            setTimeout(() => {
              onComplete(uniqueNumber);
              setIsVisible(false);
            }, 1000);
          } else {
            // Se não há números únicos disponíveis, cancela
            clearInterval(interval);
            onCancel();
          }
        }
      }, 800);

      return () => clearInterval(interval);
    } else {
      setIsVisible(false);
    }
  }, [trigger, minNumber, maxNumber, onComplete]);

  if (!isVisible) return null;

  const steps = [1, 2, 3, 'dice'];

  return (
    <div className="fixed inset-0 bg-black/70 flex flex-col items-center justify-center z-50">
      <div className="text-center">
        {currentStep < steps.length ? (
          <div className="relative">
            {steps[currentStep] === 'dice' ? (
              <div className="animate-bounce">
                <Dices className="w-32 h-32 text-[#fbb62c] mx-auto mb-4" />
                <p className="text-2xl text-white font-bold">Sorteando...</p>
              </div>
            ) : (
              <div className="text-8xl font-bold text-white mb-4 animate-pulse">
                {steps[currentStep]}
              </div>
            )}
          </div>
        ) : finalNumber !== null ? (
          <div className="text-center">
            <div className="text-6xl font-bold text-[#fbb62c] mb-4 animate-pulse">
              {finalNumber}
            </div>
            <p className="text-xl text-white">Número sorteado!</p>
          </div>
        ) : null}
        
        <button
          onClick={onCancel}
          className="mt-8 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
