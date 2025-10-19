import { useCallback } from 'react';

export function useSound() {
  const playSound = useCallback((type: 'draw' | 'success' | 'click' | 'suspense' | 'reveal' = 'draw') => {
    try {
      // Criar um contexto de áudio
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      if (type === 'draw') {
        // Som de sorteio - uma sequência de tons ascendentes
        const frequencies = [440, 554.37, 659.25, 880]; // A4, C#5, E5, A5
        const duration = 0.3;
        const delay = 0.1;
        
        frequencies.forEach((freq, index) => {
          setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration);
          }, index * delay * 1000);
        });
      } else if (type === 'suspense') {
        // Som de suspense - tons crescentes com tremolo
        const frequencies = [220, 330, 440, 550]; // A3, E4, A4, C#5
        const duration = 0.8;
        const delay = 0.2;
        
        frequencies.forEach((freq, index) => {
          setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            const tremolo = audioContext.createOscillator();
            const tremoloGain = audioContext.createGain();
            
            // Configurar tremolo
            tremolo.frequency.setValueAtTime(8, audioContext.currentTime); // 8Hz tremolo
            tremolo.type = 'sine';
            tremoloGain.gain.setValueAtTime(0.1, audioContext.currentTime);
            
            // Conectar tremolo
            tremolo.connect(tremoloGain);
            tremoloGain.connect(gainNode.gain);
            
            // Configurar oscilador principal
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration);
            tremolo.start(audioContext.currentTime);
            tremolo.stop(audioContext.currentTime + duration);
          }, index * delay * 1000);
        });
      } else if (type === 'reveal') {
        // Som de revelação - fanfarra triunfante
        const frequencies = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
        const duration = 1.0;
        
        frequencies.forEach((freq, index) => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
          oscillator.type = 'sine';
          
          const startTime = audioContext.currentTime + (index * 0.1);
          gainNode.gain.setValueAtTime(0, startTime);
          gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.1);
          gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
          
          oscillator.start(startTime);
          oscillator.stop(startTime + duration);
        });
      } else if (type === 'success') {
        // Som de sucesso - acorde maior
        const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5
        const duration = 0.5;
        
        frequencies.forEach(freq => {
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
          oscillator.type = 'sine';
          
          gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
          
          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + duration);
        });
      } else if (type === 'click') {
        // Som de clique simples
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
      }
    } catch (error) {
      console.log('Audio not supported or user interaction required:', error);
    }
  }, []);

  return { playSound };
}
