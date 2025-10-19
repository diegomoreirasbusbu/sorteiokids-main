export default function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Círculos flutuantes dinâmicos */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`circle-${i}`}
          className="absolute rounded-full bg-white/8 animate-float-circle"
          style={{
            width: `${25 + i * 6}px`,
            height: `${25 + i * 6}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${12 + Math.random() * 8}s`,
          }}
        />
      ))}

      {/* Estrelas piscantes mais frequentes */}
      {[...Array(25)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute bg-yellow-300/30 rounded-full animate-twinkle"
          style={{
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Partículas em movimento - diferentes tipos */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`particle-${i}`}
          className="absolute rounded-full bg-blue-400/15 animate-pulse-particle"
          style={{
            width: `${6 + i * 2}px`,
            height: `${6 + i * 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Partículas flutuantes */}
      {[...Array(18)].map((_, i) => (
        <div
          key={`floating-${i}`}
          className="absolute rounded-full bg-white/8 animate-floating-particle"
          style={{
            width: `${3 + Math.random() * 4}px`,
            height: `${3 + Math.random() * 4}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1.5}s`,
            animationDuration: `${10 + Math.random() * 6}s`,
          }}
        />
      ))}

      {/* Partículas em espiral */}
      {[...Array(10)].map((_, i) => (
        <div
          key={`spiral-${i}`}
          className="absolute rounded-full bg-yellow-300/20 animate-spiral-particle"
          style={{
            width: `${4 + Math.random() * 3}px`,
            height: `${4 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${8 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Partículas em zigzag */}
      {[...Array(12)].map((_, i) => (
        <div
          key={`zigzag-${i}`}
          className="absolute rounded-full bg-pink-300/15 animate-zigzag-particle"
          style={{
            width: `${2 + Math.random() * 2}px`,
            height: `${2 + Math.random() * 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1.5}s`,
            animationDuration: `${6 + Math.random() * 4}s`,
          }}
        />
      ))}

      {/* Partículas em onda */}
      {[...Array(10)].map((_, i) => (
        <div
          key={`wave-${i}`}
          className="absolute rounded-full bg-green-400/12 animate-wave-particle"
          style={{
            width: `${3 + Math.random() * 3}px`,
            height: `${3 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1.2}s`,
            animationDuration: `${9 + Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Corações flutuantes */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`heart-${i}`}
          className="absolute text-pink-300/20 animate-float-heart"
          style={{
            fontSize: `${8 + Math.random() * 6}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1.5}s`,
            animationDuration: `${8 + Math.random() * 5}s`,
          }}
        >
          ♥
        </div>
      ))}

      {/* Linhas em movimento */}
      {[...Array(6)].map((_, i) => (
        <div
          key={`line-${i}`}
          className="absolute bg-gradient-to-r from-transparent via-white/6 to-transparent animate-moving-line"
          style={{
            width: `${150 + Math.random() * 80}px`,
            height: '1px',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1.5}s`,
            animationDuration: `${6 + Math.random() * 4}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}

      {/* Partículas em queda */}
      {[...Array(12)].map((_, i) => (
        <div
          key={`falling-${i}`}
          className="absolute rounded-full bg-white/6 animate-falling-particle"
          style={{
            width: `${1 + Math.random() * 3}px`,
            height: `${1 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${12 + Math.random() * 6}s`,
          }}
        />
      ))}

      {/* Partículas em explosão */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`explosion-${i}`}
          className="absolute rounded-full bg-orange-300/12 animate-explosion-particle"
          style={{
            width: `${3 + Math.random() * 4}px`,
            height: `${3 + Math.random() * 4}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${6 + Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Partículas em órbita */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`orbit-${i}`}
          className="absolute rounded-full bg-purple-300/12 animate-orbit-particle"
          style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2.5}s`,
            animationDuration: `${12 + Math.random() * 6}s`,
          }}
        />
      ))}

      {/* Ondas suaves */}
      {[...Array(6)].map((_, i) => (
        <div
          key={`wave-${i}`}
          className="absolute bg-gradient-to-r from-transparent via-white/5 to-transparent animate-wave-smooth"
          style={{
            width: `${200 + Math.random() * 100}px`,
            height: '2px',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${8 + Math.random() * 4}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}

      {/* Partículas em movimento circular */}
      {[...Array(10)].map((_, i) => (
        <div
          key={`circular-${i}`}
          className="absolute rounded-full bg-cyan-300/10 animate-circular-motion"
          style={{
            width: `${3 + Math.random() * 2}px`,
            height: `${3 + Math.random() * 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${15 + Math.random() * 5}s`,
          }}
        />
      ))}

      {/* CSS Keyframes */}
      <style jsx>{`
        /* Transições suaves para todas as partículas */
        .animate-float-circle,
        .animate-twinkle,
        .animate-pulse-particle,
        .animate-float-heart,
        .animate-moving-line,
        .animate-floating-particle,
        .animate-spiral-particle,
        .animate-zigzag-particle,
        .animate-wave-particle,
        .animate-falling-particle,
        .animate-explosion-particle,
        .animate-orbit-particle,
        .animate-wave-smooth,
        .animate-circular-motion {
          transition: all 0.3s ease-in-out;
          will-change: transform, opacity;
        }
               @keyframes float-circle {
                 0% { 
                   transform: translateY(0) translateX(0) scale(1) rotate(0deg); 
                   opacity: 0.05; 
                 }
                 10% { 
                   transform: translateY(-8px) translateX(5px) scale(1.02) rotate(36deg); 
                   opacity: 0.12; 
                 }
                 20% { 
                   transform: translateY(-15px) translateX(12px) scale(1.05) rotate(72deg); 
                   opacity: 0.18; 
                 }
                 30% { 
                   transform: translateY(-20px) translateX(8px) scale(1.08) rotate(108deg); 
                   opacity: 0.15; 
                 }
                 40% { 
                   transform: translateY(-18px) translateX(2px) scale(1.06) rotate(144deg); 
                   opacity: 0.22; 
                 }
                 50% { 
                   transform: translateY(-12px) translateX(-5px) scale(1.03) rotate(180deg); 
                   opacity: 0.18; 
                 }
                 60% { 
                   transform: translateY(-5px) translateX(-10px) scale(1.01) rotate(216deg); 
                   opacity: 0.25; 
                 }
                 70% { 
                   transform: translateY(3px) translateX(-8px) scale(0.98) rotate(252deg); 
                   opacity: 0.20; 
                 }
                 80% { 
                   transform: translateY(8px) translateX(-3px) scale(0.96) rotate(288deg); 
                   opacity: 0.15; 
                 }
                 90% { 
                   transform: translateY(5px) translateX(2px) scale(0.99) rotate(324deg); 
                   opacity: 0.12; 
                 }
                 100% { 
                   transform: translateY(0) translateX(0) scale(1) rotate(360deg); 
                   opacity: 0.05; 
                 }
               }
        @keyframes twinkle {
          0% { opacity: 0; transform: scale(0.8) rotate(0deg); }
          15% { opacity: 0.1; transform: scale(0.9) rotate(45deg); }
          30% { opacity: 0.3; transform: scale(1.1) rotate(90deg); }
          45% { opacity: 0.5; transform: scale(1.2) rotate(135deg); }
          60% { opacity: 0.4; transform: scale(1.1) rotate(180deg); }
          75% { opacity: 0.2; transform: scale(0.95) rotate(225deg); }
          90% { opacity: 0.1; transform: scale(0.85) rotate(270deg); }
          100% { opacity: 0; transform: scale(0.8) rotate(360deg); }
        }
        @keyframes pulse-particle {
          0% { 
            transform: scale(0.8) translateY(0) translateX(0) rotate(0deg); 
            opacity: 0.03; 
          }
          12% { 
            transform: scale(0.9) translateY(-2px) translateX(1px) rotate(45deg); 
            opacity: 0.08; 
          }
          25% { 
            transform: scale(1.05) translateY(-4px) translateX(3px) rotate(90deg); 
            opacity: 0.15; 
          }
          37% { 
            transform: scale(1.1) translateY(-6px) translateX(2px) rotate(135deg); 
            opacity: 0.22; 
          }
          50% { 
            transform: scale(1.15) translateY(-8px) translateX(0) rotate(180deg); 
            opacity: 0.28; 
          }
          62% { 
            transform: scale(1.1) translateY(-6px) translateX(-2px) rotate(225deg); 
            opacity: 0.20; 
          }
          75% { 
            transform: scale(1.05) translateY(-3px) translateX(-1px) rotate(270deg); 
            opacity: 0.12; 
          }
          87% { 
            transform: scale(0.95) translateY(-1px) translateX(1px) rotate(315deg); 
            opacity: 0.06; 
          }
          100% { 
            transform: scale(0.8) translateY(0) translateX(0) rotate(360deg); 
            opacity: 0.03; 
          }
        }
        @keyframes float-heart {
          0% { 
            transform: translateY(0) translateX(0) rotate(0deg) scale(1); 
            opacity: 0.1; 
          }
          25% { 
            transform: translateY(-12px) translateX(5px) rotate(4deg) scale(1.05); 
            opacity: 0.25; 
          }
          50% { 
            transform: translateY(-5px) translateX(0) rotate(0deg) scale(1.1); 
            opacity: 0.2; 
          }
          75% { 
            transform: translateY(8px) translateX(-5px) rotate(-4deg) scale(1.05); 
            opacity: 0.3; 
          }
          100% { 
            transform: translateY(0) translateX(0) rotate(0deg) scale(1); 
            opacity: 0.1; 
          }
        }
        @keyframes moving-line {
          0% { 
            transform: translateX(-100px) translateY(0) rotate(0deg) scale(0.9); 
            opacity: 0; 
          }
          25% { 
            transform: translateX(-50px) translateY(-5px) rotate(90deg) scale(1.05); 
            opacity: 0.1; 
          }
          50% { 
            transform: translateX(0) translateY(0) rotate(180deg) scale(1.1); 
            opacity: 0.15; 
          }
          75% { 
            transform: translateX(50px) translateY(5px) rotate(270deg) scale(1.05); 
            opacity: 0.1; 
          }
          100% { 
            transform: translateX(100px) translateY(0) rotate(360deg) scale(0.9); 
            opacity: 0; 
          }
        }
        @keyframes floating-particle {
          0% { 
            transform: translateY(0) translateX(0) scale(0.9) rotate(0deg); 
            opacity: 0.05; 
          }
          20% { 
            transform: translateY(-10px) translateX(8px) scale(1.05) rotate(45deg); 
            opacity: 0.15; 
          }
          40% { 
            transform: translateY(-20px) translateX(0) scale(1.1) rotate(90deg); 
            opacity: 0.2; 
          }
          60% { 
            transform: translateY(-30px) translateX(-8px) scale(1.05) rotate(135deg); 
            opacity: 0.15; 
          }
          80% { 
            transform: translateY(-15px) translateX(-12px) scale(0.95) rotate(180deg); 
            opacity: 0.25; 
          }
          100% { 
            transform: translateY(0) translateX(0) scale(0.9) rotate(360deg); 
            opacity: 0.05; 
          }
        }
        @keyframes spiral-particle {
          0% { 
            transform: translateX(0) translateY(0) rotate(0deg) scale(0.9); 
            opacity: 0.1; 
          }
          20% { 
            transform: translateX(8px) translateY(-8px) rotate(72deg) scale(1.05); 
            opacity: 0.2; 
          }
          40% { 
            transform: translateX(0) translateY(-15px) rotate(144deg) scale(1.1); 
            opacity: 0.25; 
          }
          60% { 
            transform: translateX(-8px) translateY(-8px) rotate(216deg) scale(1.05); 
            opacity: 0.3; 
          }
          80% { 
            transform: translateX(-12px) translateY(0) rotate(288deg) scale(1.05); 
            opacity: 0.2; 
          }
          100% { 
            transform: translateX(0) translateY(0) rotate(360deg) scale(0.9); 
            opacity: 0.1; 
          }
        }
        @keyframes zigzag-particle {
          0% { 
            transform: translateX(0) translateY(0) scale(0.9) rotate(0deg); 
            opacity: 0.1; 
          }
          15% { 
            transform: translateX(6px) translateY(-4px) scale(1.05) rotate(8deg); 
            opacity: 0.2; 
          }
          30% { 
            transform: translateX(12px) translateY(0) scale(0.95) rotate(0deg); 
            opacity: 0.15; 
          }
          45% { 
            transform: translateX(18px) translateY(-4px) scale(1.1) rotate(-8deg); 
            opacity: 0.25; 
          }
          60% { 
            transform: translateX(24px) translateY(0) scale(1.05) rotate(0deg); 
            opacity: 0.2; 
          }
          75% { 
            transform: translateX(30px) translateY(-4px) scale(1.1) rotate(8deg); 
            opacity: 0.3; 
          }
          90% { 
            transform: translateX(36px) translateY(0) scale(1) rotate(0deg); 
            opacity: 0.15; 
          }
          100% { 
            transform: translateX(42px) translateY(-4px) scale(0.9) rotate(-8deg); 
            opacity: 0.05; 
          }
        }
        @keyframes wave-particle {
          0% { 
            transform: translateX(0) translateY(0) scale(0.9) rotate(0deg); 
            opacity: 0.05; 
          }
          20% { 
            transform: translateX(10px) translateY(-6px) scale(1.05) rotate(5deg); 
            opacity: 0.15; 
          }
          40% { 
            transform: translateX(20px) translateY(0) scale(1.1) rotate(0deg); 
            opacity: 0.2; 
          }
          60% { 
            transform: translateX(30px) translateY(-6px) scale(1.05) rotate(-5deg); 
            opacity: 0.25; 
          }
          80% { 
            transform: translateX(40px) translateY(0) scale(1.05) rotate(3deg); 
            opacity: 0.15; 
          }
          100% { 
            transform: translateX(50px) translateY(-4px) scale(0.9) rotate(0deg); 
            opacity: 0.05; 
          }
        }
        @keyframes falling-particle {
          0% { 
            transform: translateY(-80px) translateX(0) scale(0.8) rotate(0deg); 
            opacity: 0; 
          }
          15% { 
            transform: translateY(-60px) translateX(4px) scale(0.9) rotate(30deg); 
            opacity: 0.1; 
          }
          30% { 
            transform: translateY(-40px) translateX(8px) scale(1.05) rotate(60deg); 
            opacity: 0.2; 
          }
          50% { 
            transform: translateY(-15px) translateX(10px) scale(1.1) rotate(90deg); 
            opacity: 0.3; 
          }
          70% { 
            transform: translateY(10px) translateX(8px) scale(1.05) rotate(120deg); 
            opacity: 0.25; 
          }
          85% { 
            transform: translateY(40px) translateX(4px) scale(0.95) rotate(150deg); 
            opacity: 0.15; 
          }
          100% { 
            transform: translateY(80px) translateX(0) scale(0.8) rotate(180deg); 
            opacity: 0; 
          }
        }
        @keyframes explosion-particle {
          0% { 
            transform: scale(0.5) translateX(0) translateY(0) rotate(0deg); 
            opacity: 0; 
          }
          15% { 
            transform: scale(0.8) translateX(3px) translateY(-3px) rotate(36deg); 
            opacity: 0.3; 
          }
          30% { 
            transform: scale(1.1) translateX(0) translateY(-6px) rotate(72deg); 
            opacity: 0.4; 
          }
          45% { 
            transform: scale(1.2) translateX(-3px) translateY(-3px) rotate(108deg); 
            opacity: 0.35; 
          }
          60% { 
            transform: scale(1.1) translateX(0) translateY(0) rotate(144deg); 
            opacity: 0.25; 
          }
          75% { 
            transform: scale(0.9) translateX(3px) translateY(3px) rotate(180deg); 
            opacity: 0.15; 
          }
          90% { 
            transform: scale(0.7) translateX(0) translateY(0) rotate(216deg); 
            opacity: 0.05; 
          }
          100% { 
            transform: scale(0.4) translateX(0) translateY(0) rotate(240deg); 
            opacity: 0; 
          }
        }
               @keyframes orbit-particle {
                 0% { 
                   transform: translateX(0) translateY(0) rotate(0deg) scale(0.9); 
                   opacity: 0.08; 
                 }
                 20% { 
                   transform: translateX(12px) translateY(-12px) rotate(72deg) scale(1.05); 
                   opacity: 0.15; 
                 }
                 40% { 
                   transform: translateX(0) translateY(-24px) rotate(144deg) scale(1.1); 
                   opacity: 0.20; 
                 }
                 60% { 
                   transform: translateX(-12px) translateY(-12px) rotate(216deg) scale(1.05); 
                   opacity: 0.25; 
                 }
                 80% { 
                   transform: translateX(-18px) translateY(0) rotate(288deg) scale(1.05); 
                   opacity: 0.15; 
                 }
                 100% { 
                   transform: translateX(0) translateY(0) rotate(360deg) scale(0.9); 
                   opacity: 0.08; 
                 }
               }
               @keyframes wave-smooth {
                 0% { 
                   transform: translateX(-100px) translateY(0) rotate(0deg) scale(0.8); 
                   opacity: 0; 
                 }
                 25% { 
                   transform: translateX(-50px) translateY(-3px) rotate(5deg) scale(1.0); 
                   opacity: 0.3; 
                 }
                 50% { 
                   transform: translateX(0) translateY(0) rotate(0deg) scale(1.2); 
                   opacity: 0.5; 
                 }
                 75% { 
                   transform: translateX(50px) translateY(3px) rotate(-5deg) scale(1.0); 
                   opacity: 0.3; 
                 }
                 100% { 
                   transform: translateX(100px) translateY(0) rotate(0deg) scale(0.8); 
                   opacity: 0; 
                 }
               }
               @keyframes circular-motion {
                 0% { 
                   transform: translateX(0) translateY(0) rotate(0deg) scale(0.8); 
                   opacity: 0.05; 
                 }
                 12% { 
                   transform: translateX(8px) translateY(-8px) rotate(45deg) scale(0.9); 
                   opacity: 0.12; 
                 }
                 25% { 
                   transform: translateX(15px) translateY(-15px) rotate(90deg) scale(1.0); 
                   opacity: 0.20; 
                 }
                 37% { 
                   transform: translateX(20px) translateY(-10px) rotate(135deg) scale(1.1); 
                   opacity: 0.25; 
                 }
                 50% { 
                   transform: translateX(15px) translateY(0) rotate(180deg) scale(1.2); 
                   opacity: 0.30; 
                 }
                 62% { 
                   transform: translateX(8px) translateY(8px) rotate(225deg) scale(1.1); 
                   opacity: 0.25; 
                 }
                 75% { 
                   transform: translateX(0) translateY(15px) rotate(270deg) scale(1.0); 
                   opacity: 0.20; 
                 }
                 87% { 
                   transform: translateX(-8px) translateY(8px) rotate(315deg) scale(0.9); 
                   opacity: 0.12; 
                 }
                 100% { 
                   transform: translateX(0) translateY(0) rotate(360deg) scale(0.8); 
                   opacity: 0.05; 
                 }
               }
      `}</style>
    </div>
  );
}
