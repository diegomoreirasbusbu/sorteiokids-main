import { Monitor, Smartphone, Sparkles } from 'lucide-react';
import FestivalLogo from '../components/FestivalLogo';
import BackgroundAnimation from '../components/BackgroundAnimation';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#e42515] flex flex-col items-center justify-center p-8 relative">
      <BackgroundAnimation />
      <div className="text-center mb-12">
        <FestivalLogo />
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">
        <a
          href="/display"
          className="bg-white rounded-3xl p-10 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 flex flex-col items-center gap-6 group"
        >
          <div className="w-24 h-24 rounded-full bg-[#00139E] flex items-center justify-center group-hover:rotate-12 transition-transform border-4 border-[#fbb62c]">
            <Monitor className="w-12 h-12 text-white" />
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Telão
            </h2>
            <p className="text-gray-600">
              Exibir números sorteados para o público
            </p>
          </div>
        </a>

        <a
          href="/control"
          className="bg-white rounded-3xl p-10 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 flex flex-col items-center gap-6 group"
        >
          <div className="w-24 h-24 rounded-full bg-[#00139E] flex items-center justify-center group-hover:rotate-12 transition-transform border-4 border-[#fbb62c]">
            <Smartphone className="w-12 h-12 text-white" />
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Controle
            </h2>
            <p className="text-gray-600">
              Sortear números do seu celular
            </p>
          </div>
        </a>
      </div>

      <div className="mt-12 text-white text-center max-w-2xl">
        <p className="text-lg">
          Escolha o Telão para exibir em uma tela grande e o Controle para sortear números do seu celular.
          Ambos sincronizam automaticamente em tempo real!
        </p>
      </div>
    </div>
  );
}
