import { useEffect } from "react";

export default function WinterIntro({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 4000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <>
      <style>{`
        .winter-screen {
          position: fixed;
          inset: 0;
          z-index: 9999;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          color: white;
          background: linear-gradient(180deg, #101d38, #24466b, #8db6d1);
          animation: screenFade 4s ease forwards;
        }

        .winter-brand {
          text-align: center;
          z-index: 2;
          animation: brandShow 1.5s ease both;
        }

        .winter-brand h1 {
          font-size: clamp(40px, 8vw, 72px);
          letter-spacing: 8px;
          margin: 0;
          text-shadow: 0 0 25px #b8ddff;
        }

        .winter-brand p {
          font-size: 13px;
          letter-spacing: 2px;
        }

        .winter-santa {
          position: absolute;
          top: 20%;
          left: -120px;
          font-size: 75px;
          white-space: nowrap;
          animation: santaMove 4s linear forwards;
        }

        .winter-moon {
          position: absolute;
          top: 8%;
          right: 12%;
          font-size: 40px;
        }

        .winter-snow {
          position: absolute;
          top: -30px;
          color: white;
          animation: snowMove linear infinite;
          pointer-events: none;
        }

        .winter-hill {
          position: absolute;
          bottom: -70px;
          width: 120%;
          height: 130px;
          border-radius: 50% 50% 0 0;
          background: #f4f8fc;
        }

        @keyframes santaMove {
          from { left: -120px; transform: translateY(0); }
          50% { transform: translateY(-25px); }
          to { left: 110%; transform: translateY(10px); }
        }

        @keyframes snowMove {
          to { transform: translateY(110vh) rotate(360deg); }
        }

        @keyframes brandShow {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes screenFade {
          0%, 80% { opacity: 1; }
          100% { opacity: 0; visibility: hidden; }
        }

        @media (prefers-reduced-motion: reduce) {
          .winter-screen, .winter-santa, .winter-snow {
            animation-duration: 0.1s;
          }
        }
      `}</style>

      <div className="winter-screen">
        <div className="winter-moon">🌙</div>

        {Array.from({ length: 35 }, (_, i) => (
          <span
            key={i}
            className="winter-snow"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 7) * 0.3}s`,
              animationDuration: `${3 + (i % 4)}s`,
              fontSize: `${10 + (i % 12)}px`,
            }}
          >
            ❄
          </span>
        ))}

        <div className="winter-santa">🎅 🛷</div>

        <div className="winter-brand">
          <h1>NEDA.DEV</h1>
          <p>Building dreams, one line at a time.</p>
          <p>❄ Merry Christmas & Happy New Year ❄</p>
        </div>

        <div className="winter-hill" />
      </div>
    </>
  );
}
