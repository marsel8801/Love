import { useState, useRef } from "react";
import earnIt from "../../assets/earn-it.mp3";

const SCREENS = { ENVELOPE: "envelope", TODO: "todo", QUESTION: "question", RESULT: "result" };

const TG_TOKEN = "8638563764:AAF8cKbtFzVWOnrzB1e-GpOGHcyMRleyvp8";
const TG_CHAT_ID = "6983729735";

const C = {
  bg: "#1a0a1e",
  bg2: "#2a1030",
  pink: "#ff6b9d",
  rose: "#e8407a",
  light: "#ffd6e7",
  muted: "#c084a0",
  white: "#fff0f5",
};

async function sendTelegram(text) {
  await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: TG_CHAT_ID, text }),
  });
}

function Envelope({ onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: C.bg, gap: "1.5rem" }}>
      <div
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ cursor: "pointer", transform: hovered ? "scale(1.08)" : "scale(1)", transition: "transform 0.2s", filter: hovered ? "drop-shadow(0 0 18px #ff6b9d88)" : "none" }}
      >
        <svg width="220" height="160" viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="36" width="212" height="120" rx="10" fill="#2a1030" stroke="#ff6b9d" strokeWidth="2" />
          <polygon points="4,36 110,115 216,36" fill="none" stroke="#ff6b9d" strokeWidth="2" strokeLinejoin="round" />
          <line x1="4" y1="156" x2="76" y2="92" stroke="#e8407a" strokeWidth="1" />
          <line x1="216" y1="156" x2="144" y2="92" stroke="#e8407a" strokeWidth="1" />
          <text x="110" y="28" textAnchor="middle" fontSize="26">💌</text>
        </svg>
      </div>
      <p style={{ fontSize: 14, color: C.muted, animation: "pulse 2s infinite" }}>нажми на конверт</p>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
    </div>
  );
}

function TodoCard({ onOpen }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: C.bg }}>
      <div style={{ background: C.bg2, border: `1px solid ${C.rose}44`, borderRadius: 24, padding: "2.5rem 2rem", maxWidth: 360, width: "90%", textAlign: "center" }}>
        <h1 style={{ fontSize: "3rem", fontWeight: 700, color: C.pink, marginBottom: "2rem", letterSpacing: -1 }}>Нурзина</h1>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: "1.5rem" }}>с уважением и заботой 🌹</p>
        <button
          onClick={onOpen}
          style={{ width: "100%", padding: "13px", borderRadius: 12, border: `1.5px solid ${C.pink}`, background: "transparent", color: C.pink, fontSize: 15, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={e => { e.target.style.background = C.rose; e.target.style.color = C.white; }}
          onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = C.pink; }}
        >
          открыть
        </button>
      </div>
    </div>
  );
}

function Question({ onAnswer }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: C.bg }}>
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <p style={{ fontSize: "1.4rem", fontWeight: 500, color: C.light, marginBottom: "2.5rem", lineHeight: 1.5 }}>ты что обиделась или нет?</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          <button
            onClick={() => onAnswer("да — обиделась")}
            style={{ padding: "13px 40px", borderRadius: 12, border: `1.5px solid ${C.pink}`, background: "transparent", color: C.pink, fontSize: 16, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.target.style.background = C.rose; e.target.style.color = C.white; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = C.pink; }}
          >
            да
          </button>
          <button
            onClick={() => onAnswer("нет — не обиделась")}
            style={{ padding: "13px 40px", borderRadius: 12, border: `1.5px solid ${C.muted}55`, background: "transparent", color: C.muted, fontSize: 16, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.target.style.background = "#ffffff11"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; }}
          >
            нет
          </button>
        </div>
      </div>
    </div>
  );
}

function Result({ answer }) {
  const isYes = answer === "да — обиделась";
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", background: C.bg }}>
      <div style={{ textAlign: "center" }}>
        {isYes ? (
          <>
            <div style={{ fontSize: "7rem" }}> <img src="/public/c.jfif" alt="logo" /> </div>
            <div style={{ fontSize: "4rem", fontWeight: 700, color: C.pink, marginTop: "0.5rem" }}>sorry</div>
            <div style={{ fontSize: "1.2rem", color: C.muted, marginTop: "0.5rem" }}>я правда сожалею</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: "7rem" }}> <img src="/public/m.jfif" alt="logo" /> </div>
            <div style={{ fontSize: "2rem", fontWeight: 600, color: C.light, marginTop: "0.5rem" }}>всё хорошо!</div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [screen, setScreen] = useState(SCREENS.ENVELOPE);
  const [answer, setAnswer] = useState(null);
  const audioRef = useRef(null);

  const startMusic = () => {
    if (!audioRef.current) {
      const audio = new Audio(earnIt);
      audio.loop = true;
      audio.volume = 0.6;
      audio.play();
      audioRef.current = audio;
    }
    setScreen(SCREENS.TODO);
  };

  const handleAnswer = (val) => {
    setAnswer(val);
    setScreen(SCREENS.RESULT);
    sendTelegram(`💌 Нурзина ответила: ${val}`).catch(console.error);
  };

  return (
    <>
      {screen === SCREENS.ENVELOPE && <Envelope onClick={startMusic} />}
      {screen === SCREENS.TODO && <TodoCard onOpen={() => setScreen(SCREENS.QUESTION)} />}
      {screen === SCREENS.QUESTION && <Question onAnswer={handleAnswer} />}
      {screen === SCREENS.RESULT && <Result answer={answer} />}
    </>
  );
}
