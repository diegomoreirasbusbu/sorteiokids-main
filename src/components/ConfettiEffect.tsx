import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiEffectProps {
  trigger: boolean;
  onComplete?: () => void;
  intensity?: 'low' | 'medium' | 'high';
}

export default function ConfettiEffect({ trigger, onComplete, intensity = 'high' }: ConfettiEffectProps) {
  useEffect(() => {
    if (trigger) {
      // Configuração baseada na intensidade - mais moderada
      const config = {
        low: { duration: 1500, particleCount: 20, interval: 400 },
        medium: { duration: 2500, particleCount: 35, interval: 300 },
        high: { duration: 3500, particleCount: 50, interval: 250 }
      };

      const { duration, particleCount, interval } = config[intensity];
      const animationEnd = Date.now() + duration;

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const colors = ['#e42515', '#00139E', '#fbb62c', '#ffffff', '#22c55e', '#8b5cf6'];

      const intervalId = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(intervalId);
          onComplete?.();
          return;
        }

        // Confete do centro - reduzido
        confetti({
          particleCount: particleCount / 2, // Reduzido pela metade
          startVelocity: 20, // Velocidade menor
          ticks: 150,
          origin: {
            x: 0.5,
            y: 0.5
          },
          colors: colors,
          shapes: ['circle', 'square'], // Removido 'star' para ser mais sutil
          gravity: 0.6, // Gravidade menor
          scalar: 1.0, // Tamanho menor
          drift: 0.05, // Drift menor
          spread: 30 // Spread menor
        });

        // Confete das laterais - reduzido
        confetti({
          particleCount: particleCount / 3, // Reduzido
          startVelocity: 20, // Velocidade menor
          ticks: 150,
          origin: {
            x: randomInRange(0.1, 0.3),
            y: Math.random() - 0.2
          },
          colors: colors,
          shapes: ['circle', 'square'],
          gravity: 0.5, // Gravidade menor
          scalar: 0.8, // Tamanho menor
          drift: 0.1 // Drift menor
        });

        confetti({
          particleCount: particleCount / 3, // Reduzido
          startVelocity: 20, // Velocidade menor
          ticks: 150,
          origin: {
            x: randomInRange(0.7, 0.9),
            y: Math.random() - 0.2
          },
          colors: colors,
          shapes: ['circle', 'square'],
          gravity: 0.5, // Gravidade menor
          scalar: 0.8, // Tamanho menor
          drift: -0.1 // Drift menor
        });

        // Confete do topo - reduzido
        confetti({
          particleCount: particleCount / 4, // Reduzido
          startVelocity: 15, // Velocidade menor
          ticks: 150,
          origin: {
            x: randomInRange(0.2, 0.8),
            y: 0.1
          },
          colors: colors,
          shapes: ['circle', 'square'], // Removido 'star'
          gravity: 0.6, // Gravidade menor
          scalar: 0.8, // Tamanho menor
          drift: 0
        });
      }, interval);

      return () => clearInterval(intervalId);
    }
  }, [trigger, onComplete, intensity]);

  return null;
}
