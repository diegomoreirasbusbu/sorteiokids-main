import React from 'react';
import { X, Trash2, Download } from 'lucide-react';

interface NumberHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  drawnNumbers: number[];
  onClearHistory: () => void;
}

export default function NumberHistory({ 
  isOpen, 
  onClose, 
  drawnNumbers, 
  onClearHistory 
}: NumberHistoryProps) {
  if (!isOpen) return null;

  const handleClearHistory = () => {
    if (window.confirm('Tem certeza que deseja limpar todo o histórico de números sorteados?')) {
      onClearHistory();
    }
  };

  const handleDownloadHistory = () => {
    const data = {
      title: 'Histórico de Números Sorteados - SorteKids',
      totalNumbers: drawnNumbers.length,
      numbers: drawnNumbers,
      generatedAt: new Date().toLocaleString('pt-BR'),
      range: drawnNumbers.length > 0 ? `${Math.min(...drawnNumbers)} - ${Math.max(...drawnNumbers)}` : 'N/A'
    };

    const content = `HISTÓRICO DE NÚMEROS SORTEADOS - SORTEKIDS
===============================================

Total de números sorteados: ${data.totalNumbers}
Intervalo: ${data.range}
Gerado em: ${data.generatedAt}

NÚMEROS SORTEADOS:
${drawnNumbers.map((num, index) => `${index + 1}. ${num}`).join('\n')}

===============================================
SorteKids - Sistema de Sorteio Local
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `historico-sortekids-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-2xl p-4 sm:p-6 max-w-4xl w-full max-h-[90vh] sm:max-h-[80vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Histórico de Números
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-4 p-3 sm:p-4 bg-gray-50 rounded-lg">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <span className="text-sm sm:text-lg font-semibold text-gray-700">
              Total: {drawnNumbers.length} números
            </span>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleDownloadHistory}
                className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
              >
                <Download className="w-4 h-4" />
                Baixar
              </button>
              <button
                onClick={handleClearHistory}
                className="flex items-center justify-center gap-2 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
              >
                <Trash2 className="w-4 h-4" />
                Limpar
              </button>
            </div>
          </div>
        </div>

        {/* Numbers Grid */}
        <div className="flex-1 overflow-y-auto">
          {drawnNumbers.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <p className="text-gray-500 text-sm sm:text-lg">Nenhum número sorteado ainda</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 sm:gap-3">
              {drawnNumbers.map((number, index) => (
                <div
                  key={index}
                  className="bg-[#00139E] text-white rounded-lg p-2 sm:p-3 text-center font-bold text-sm sm:text-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  {number}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 text-xs sm:text-sm text-gray-600">
            <span>Números em ordem crescente</span>
            <span>{drawnNumbers.length} de {drawnNumbers.length > 0 ? Math.max(...drawnNumbers) - Math.min(...drawnNumbers) + 1 : 0} possíveis</span>
          </div>
        </div>
      </div>
    </div>
  );
}
