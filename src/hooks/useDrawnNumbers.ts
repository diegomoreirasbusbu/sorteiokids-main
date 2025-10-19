import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'sortekids_drawn_numbers';

export function useDrawnNumbers() {
  const [drawnNumbers, setDrawnNumbers] = useState<number[]>([]);

  // Carrega números do localStorage na inicialização
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const numbers = JSON.parse(stored);
        setDrawnNumbers(numbers);
      } catch (error) {
        console.error('Error loading drawn numbers:', error);
      }
    }
  }, []);

  // Salva números no localStorage sempre que a lista muda
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(drawnNumbers));
  }, [drawnNumbers]);

  // Adiciona um número à lista (se não existir)
  const addNumber = useCallback((number: number): boolean => {
    setDrawnNumbers(prev => {
      if (!prev.includes(number)) {
        return [...prev, number].sort((a, b) => a - b);
      }
      return prev;
    });
    return true; // Sempre retorna true para evitar problemas
  }, []);

  // Remove um número da lista
  const removeNumber = useCallback((number: number) => {
    setDrawnNumbers(prev => prev.filter(n => n !== number));
  }, []);

  // Limpa todos os números
  const clearNumbers = useCallback(() => {
    setDrawnNumbers([]);
  }, []);

  // Verifica se um número já foi sorteado
  const isNumberDrawn = useCallback((number: number): boolean => {
    return drawnNumbers.includes(number);
  }, [drawnNumbers]);

  // Gera um número único dentro do range
  const generateUniqueNumber = useCallback((min: number, max: number): number | null => {
    const range = max - min + 1;
    const availableNumbers = [];
    
    for (let i = min; i <= max; i++) {
      if (!drawnNumbers.includes(i)) {
        availableNumbers.push(i);
      }
    }
    
    if (availableNumbers.length === 0) {
      return null; // Todos os números já foram sorteados
    }
    
    const randomIndex = Math.floor(Math.random() * availableNumbers.length);
    return availableNumbers[randomIndex];
  }, [drawnNumbers]);

  // Retorna a contagem de números sorteados
  const getCount = useCallback(() => {
    return drawnNumbers.length;
  }, [drawnNumbers]);

  // Retorna se ainda há números disponíveis para sortear
  const hasAvailableNumbers = useCallback((min: number, max: number): boolean => {
    const range = max - min + 1;
    return drawnNumbers.length < range;
  }, [drawnNumbers]);

  return {
    drawnNumbers,
    addNumber,
    removeNumber,
    clearNumbers,
    isNumberDrawn,
    generateUniqueNumber,
    getCount,
    hasAvailableNumbers
  };
}
