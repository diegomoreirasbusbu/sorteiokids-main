import React, { useState } from 'react';
import { X, Users, Key } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (sessionCode: string) => void;
}

export default function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  const [sessionCode, setSessionCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSessionCode = () => {
    setIsGenerating(true);
    // Gera um código de 6 dígitos
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setSessionCode(code);
    setIsGenerating(false);
  };

  const handleLogin = () => {
    if (sessionCode.trim()) {
      onLogin(sessionCode.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#e42515] to-[#fbb62c] rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Conectar Sessão
              </h2>
              <p className="text-sm text-gray-600">
                Digite o código da sessão
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Código da Sessão
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={sessionCode}
                onChange={(e) => setSessionCode(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite o código de 6 dígitos"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg font-mono"
                maxLength={6}
              />
              <button
                onClick={generateSessionCode}
                disabled={isGenerating}
                className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
                title="Gerar código aleatório"
              >
                <Key className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Use o mesmo código em ambos os dispositivos
            </p>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleLogin}
            disabled={!sessionCode.trim()}
            className="flex-1 bg-gradient-to-r from-[#e42515] to-[#fbb62c] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Conectar
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all"
          >
            Cancelar
          </button>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">Como usar:</h3>
          <ol className="text-sm text-blue-800 space-y-1">
            <li>1. Gere um código ou digite um existente</li>
            <li>2. Use o mesmo código em ambos os dispositivos</li>
            <li>3. Aguarde a sincronização automática</li>
          </ol>
        </div>
      </div>
    </div>
  );
}

