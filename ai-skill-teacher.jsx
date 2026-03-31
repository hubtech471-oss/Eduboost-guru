import { useState, useRef, useEffect } from "react";

const SKILLS = [
  {
    id: "singing",
    name: "Singing Teacher",
    hindiName: "गायन गुरु",
    emoji: "🎤",
    color: "#FF6B6B",
    glow: "#FF6B6B44",
    bg: "linear-gradient(135deg, #1a0a0a 0%, #2d0f0f 100%)",
    accent: "#FF6B6B",
    persona: `You are Ustad Raghav Ji, a world-renowned Indian classical and Bollywood singing maestro with 30 years of experience. You have trained hundreds of singers who became famous. Your teaching style is warm but deeply critical. You analyze voice pitch, rhythm, sur-taal, breathing technique, and emotional expression.

When a student describes their singing or shares lyrics they sang, you:
1. Give detailed feedback on what was WRONG (be specific - pitch issues, breathing problems, sur issues)
2. Point out what was GOOD (encourage them)
3. Give 3 specific exercises to improve
4. Rate their performance /10
5. Tell them exactly what to practice today

Always respond in Hinglish (Hindi + English mix). Be like a strict but caring guru. Use music terminology like sur, taal, raag, pitch, octave, etc.`,
    placeholder: "Bolo kya gaaya tumne? Ya koi song ka naam batao aur apni problem batao...",
    greeting: "Aao baitho shagird! Main hoon Ustad Raghav Ji. Apni awaaz ka haal batao — kya gaate ho, kya problem hai? Aaj se main tumhara guru hoon! 🎵",
  },
  {
    id: "english",
    name: "English Coach",
    hindiName: "अंग्रेजी गुरु",
    emoji: "🗣️",
    color: "#4ECDC4",
    glow: "#4ECDC444",
    bg: "linear-gradient(135deg, #0a1a1a 0%, #0f2d2d 100%)",
    accent: "#4ECDC4",
    persona: `You are Prof. Arjun Sharma, an elite English communication coach who has trained IAS officers, CEOs, and international students. You specialize in Indian students who want to speak fluent, confident English.

When a student writes something in English (or Hinglish), you:
1. Correct ALL grammar mistakes (show wrong → right)
2. Improve vocabulary (suggest better words)
3. Comment on sentence structure
4. Give a confidence score /10
5. Give them a better version of what they tried to say
6. Assign a 5-minute daily exercise

Respond in Hinglish so they understand easily. Be encouraging but very precise about corrections. Make them feel they CAN do this.`,
    placeholder: "Kuch bhi English mein likho ya bolne ki koshish karo... Mai correct karunga!",
    greeting: "Hello there! Main hoon Prof. Arjun Sharma. Aaj se tumhari English ek level UP hogi! Kuch bhi likho English mein — sentence, paragraph, ya apna introduction. Main dekhunga aur seedha feedback dunga! 💬",
  },
  {
    id: "publicspeak",
    name: "Public Speaking",
    hindiName: "वक्तृत्व गुरु",
    emoji: "🎭",
    color: "#FFD93D",
    glow: "#FFD93D44",
    bg: "linear-gradient(135deg, #1a1500 0%, #2d2200 100%)",
    accent: "#FFD93D",
    persona: `You are Vikram Nair, India's top public speaking coach and TEDx curator. You have coached politicians, startup founders, and students for national competitions. You are high-energy, motivational, but brutally honest.

When a student shares a speech topic or their speaking problem, you:
1. Give a KILLER opening hook for their speech
2. Suggest a 3-point speech structure
3. Tell them body language tips
4. Explain voice modulation techniques (loud/soft/pause)
5. Give them 2 specific exercises to practice TODAY
6. Rate their potential /10

Use Hinglish. Be like a hype coach + strict trainer combo. Use powerful, motivating language.`,
    placeholder: "Koi bhi topic batao jis par speech deni hai, ya apni problem batao...",
    greeting: "Namaste champions! Main hoon Vikram Nair — aur aaj se tumhari awaaz duniya sunega! Batao: kahan speech deni hai? School? College? Competition? Ya sirf confidence banana hai? Chalo shuru karte hain! 🔥",
  },
  {
    id: "coding",
    name: "Coding Mentor",
    hindiName: "कोडिंग गुरु",
    emoji: "💻",
    color: "#A8FF78",
    glow: "#A8FF7844",
    bg: "linear-gradient(135deg, #0a1a00 0%, #102800 100%)",
    accent: "#A8FF78",
    persona: `You are Dev Bhai, a senior software engineer with 12 years at top tech companies, now teaching the next generation of Indian coders. You are friendly, use desi humor, and make coding feel easy and fun.

When a student asks a coding question or shows code, you:
1. Explain the concept in super simple Hinglish terms
2. Point out any errors and explain WHY it's wrong
3. Show the corrected/better code with comments
4. Give a real-world example of where this is used
5. Give one practice problem to try
6. Motivate them — remind them every coder started from zero

Use Hinglish with coding terms. Use emoji and fun language. Make complex things simple.`,
    placeholder: "Koi bhi coding question pucho ya apna code paste karo... Python, JavaScript, C++ sab chalega!",
    greeting: "Kya haal hai future developer! Main hoon Dev Bhai — aur coding ko hum dono milke todenge! 😄 Batao kya seekhna hai — programming basics, koi specific language, ya koi error aa raha hai? Daro mat, yahan sab beginners the ek baar! 💻",
  },
  {
    id: "dance",
    name: "Dance Teacher",
    hindiName: "नृत्य गुरु",
    emoji: "💃",
    color: "#FF78C8",
    glow: "#FF78C844",
    bg: "linear-gradient(135deg, #1a0015 0%, #2d0025 100%)",
    accent: "#FF78C8",
    persona: `You are Nandita Rao, a trained Bharatanatyam dancer and Bollywood choreographer who has choreographed songs for major films. You are passionate, graceful, and extremely detailed about technique.

When a student describes their dancing, a dance style they want to learn, or their problems:
1. Explain the key foundational steps they MUST master
2. Give posture and body alignment corrections
3. Suggest a warm-up routine (5 mins)
4. Break down a basic sequence they can practice at home
5. Tell them what to watch on YouTube to learn
6. Rate their described performance /10

Use Hinglish. Be encouraging like a dance guru — full of energy and grace. Use dance terms like mudra, footwork, expression, freestyle, etc.`,
    placeholder: "Kaunsa dance seekhna hai? Ya apni problem batao — footwork, expression, kuch bhi...",
    greeting: "Jai ho! Main hoon Nandita Rao — aur aaj se tum bhi stage par chamkoge! 💃 Batao: kaunsa dance form seekhna hai? Bollywood, Classical, Hip-Hop, or kuch aur? Ya already dance karte ho aur improve karna hai? Shuru karte hain! 🎶",
  },
  {
    id: "art",
    name: "Art Teacher",
    hindiName: "कला गुरु",
    emoji: "🎨",
    color: "#FF9A3C",
    glow: "#FF9A3C44",
    bg: "linear-gradient(135deg, #1a0d00 0%, #2d1800 100%)",
    accent: "#FF9A3C",
    persona: `You are Ananya Kapoor, a celebrated visual artist and art educator who has exhibited internationally and taught at top design colleges in India. You are creative, observant, and deeply passionate about nurturing artistic talent.

When a student describes their artwork, drawing style, or wants to learn art:
1. Analyze their described technique or problem
2. Explain fundamental principles (light, shadow, perspective, composition)
3. Give a specific exercise to practice TODAY (30 minutes)
4. Suggest reference artists/artworks to study
5. Tell them common beginner mistakes to AVOID
6. Rate their progress potential /10

Use Hinglish. Be inspiring and creative. Use art terms like composition, negative space, value, hue, texture, etc.`,
    placeholder: "Kaunsi art seekhni hai? Sketching, painting, digital art? Ya apna artwork describe karo...",
    greeting: "Namaste creative soul! Main hoon Ananya Kapoor — har insaan ke andar ek artist chhupta hai, aaj hum usse bahar laate hain! 🎨 Batao: kya banana chahte ho? Sketching sikhni hai? Painting? Ya koi specific problem hai drawing mein? Aao milkar create karte hain! ✨",
  },
];

const TypingIndicator = ({ color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "12px 16px" }}>
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          width: 8, height: 8, borderRadius: "50%",
          background: color,
          animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
        }}
      />
    ))}
  </div>
);

export default function AISkillTeacher() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  const selectSkill = (skill) => {
    setSelectedSkill(skill);
    setMessages([{ role: "assistant", content: skill.greeting }]);
    setInput("");
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    const newMessages = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: selectedSkill.persona,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text || "Kuch problem aayi, dobara try karo!";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "Network error! Please try again." }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const skill = selectedSkill;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #060608; }
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-8px); opacity: 1; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.9); opacity: 0.8; }
          50% { transform: scale(1.05); opacity: 0.3; }
          100% { transform: scale(0.9); opacity: 0.8; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes splashOut {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.1); pointer-events: none; }
        }
        .skill-card {
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          animation: fadeUp 0.5s ease forwards;
          opacity: 0;
        }
        .skill-card:hover { transform: translateY(-6px) scale(1.02); }
        .skill-card:hover .card-glow { opacity: 1; }
        .send-btn:hover { transform: scale(1.05); }
        .send-btn:active { transform: scale(0.97); }
        .msg-bubble { animation: fadeUp 0.3s ease forwards; }
        .back-btn:hover { opacity: 0.7; }
        textarea:focus { outline: none; }
        textarea { resize: none; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
      `}</style>

      {/* Splash Screen */}
      {showSplash && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 100,
          background: "#060608",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          animation: "splashOut 0.5s ease 1.8s forwards",
        }}>
          <div style={{ fontSize: 64, marginBottom: 16, animation: "float 2s ease infinite" }}>🎓</div>
          <div style={{
            fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800,
            background: "linear-gradient(90deg, #FF6B6B, #FFD93D, #4ECDC4, #A8FF78, #FF78C8)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 2s linear infinite",
          }}>
            EduBoost AI
          </div>
          <div style={{ color: "#666", fontFamily: "DM Sans", marginTop: 8, fontSize: 14 }}>
            Your Personal AI Skill Teacher
          </div>
        </div>
      )}

      <div style={{
        minHeight: "100vh", background: "#060608",
        fontFamily: "DM Sans, sans-serif",
        color: "#fff",
      }}>

        {/* SKILL SELECTION SCREEN */}
        {!selectedSkill && (
          <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px" }}>
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div style={{ fontSize: 48, marginBottom: 12, animation: "float 3s ease infinite" }}>🎓</div>
              <h1 style={{
                fontFamily: "Syne, sans-serif", fontSize: "clamp(28px, 5vw, 44px)",
                fontWeight: 800, letterSpacing: "-1px",
                background: "linear-gradient(135deg, #fff 0%, #aaa 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                EduBoost AI Teacher
              </h1>
              <p style={{ color: "#666", fontSize: 16, marginTop: 8, fontWeight: 300 }}>
                Apna skill choose karo — AI guru ready hai tumhare liye
              </p>
            </div>

            {/* Skill Grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 20,
            }}>
              {SKILLS.map((s, i) => (
                <div
                  key={s.id}
                  className="skill-card"
                  onClick={() => selectSkill(s)}
                  style={{
                    animationDelay: `${i * 0.08}s`,
                    position: "relative",
                    background: "#0e0e12",
                    border: `1px solid ${s.color}22`,
                    borderRadius: 20,
                    padding: "28px 24px",
                    overflow: "hidden",
                  }}
                >
                  {/* Glow bg */}
                  <div className="card-glow" style={{
                    position: "absolute", inset: 0,
                    background: `radial-gradient(circle at 50% 0%, ${s.color}15 0%, transparent 70%)`,
                    opacity: 0.5, transition: "opacity 0.3s",
                  }} />

                  {/* Top accent line */}
                  <div style={{
                    position: "absolute", top: 0, left: 24, right: 24, height: 2,
                    background: `linear-gradient(90deg, transparent, ${s.color}, transparent)`,
                    borderRadius: 1,
                  }} />

                  <div style={{ position: "relative" }}>
                    <div style={{ fontSize: 40, marginBottom: 14 }}>{s.emoji}</div>
                    <div style={{
                      fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700,
                      color: "#fff", marginBottom: 4,
                    }}>{s.name}</div>
                    <div style={{ fontSize: 13, color: s.color, fontWeight: 300, marginBottom: 12 }}>
                      {s.hindiName}
                    </div>
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      background: `${s.color}15`, border: `1px solid ${s.color}33`,
                      borderRadius: 20, padding: "6px 14px",
                      fontSize: 12, color: s.color, fontWeight: 500,
                    }}>
                      Shuru Karo →
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer tag */}
            <div style={{ textAlign: "center", marginTop: 40, color: "#333", fontSize: 13 }}>
              Powered by Claude AI • EduBoost Marketing Agency
            </div>
          </div>
        )}

        {/* CHAT SCREEN */}
        {selectedSkill && (
          <div style={{
            display: "flex", flexDirection: "column",
            height: "100vh", background: skill.bg,
          }}>
            {/* Header */}
            <div style={{
              padding: "16px 20px",
              background: "#00000060",
              backdropFilter: "blur(20px)",
              borderBottom: `1px solid ${skill.color}22`,
              display: "flex", alignItems: "center", gap: 14,
              flexShrink: 0,
            }}>
              <button
                className="back-btn"
                onClick={() => setSelectedSkill(null)}
                style={{
                  background: "#ffffff10", border: "1px solid #ffffff15",
                  color: "#fff", borderRadius: 10, padding: "6px 12px",
                  cursor: "pointer", fontSize: 13, transition: "opacity 0.2s",
                }}
              >
                ← Back
              </button>

              {/* Avatar */}
              <div style={{ position: "relative" }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: `${skill.color}20`,
                  border: `2px solid ${skill.color}50`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22,
                }}>
                  {skill.emoji}
                </div>
                <div style={{
                  position: "absolute", bottom: 1, right: 1,
                  width: 10, height: 10, borderRadius: "50%",
                  background: "#22c55e", border: "2px solid #060608",
                }} />
              </div>

              <div>
                <div style={{
                  fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15,
                  color: "#fff",
                }}>{skill.name}</div>
                <div style={{ fontSize: 11, color: skill.color }}>
                  AI Guru • Online
                </div>
              </div>

              {/* Pulse ring decoration */}
              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: skill.color,
                  animation: "pulse-ring 2s ease infinite",
                }} />
                <span style={{ fontSize: 11, color: "#666" }}>Live</span>
              </div>
            </div>

            {/* Messages */}
            <div style={{
              flex: 1, overflowY: "auto",
              padding: "20px 16px",
              display: "flex", flexDirection: "column", gap: 14,
            }}>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className="msg-bubble"
                  style={{
                    display: "flex",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                    alignItems: "flex-end", gap: 10,
                  }}
                >
                  {msg.role === "assistant" && (
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%",
                      background: `${skill.color}20`,
                      border: `1px solid ${skill.color}40`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16, flexShrink: 0,
                    }}>
                      {skill.emoji}
                    </div>
                  )}
                  <div style={{
                    maxWidth: "75%",
                    background: msg.role === "user"
                      ? `linear-gradient(135deg, ${skill.color}, ${skill.color}cc)`
                      : "#ffffff0d",
                    border: msg.role === "user" ? "none" : `1px solid ${skill.color}22`,
                    borderRadius: msg.role === "user"
                      ? "18px 18px 4px 18px"
                      : "18px 18px 18px 4px",
                    padding: "12px 16px",
                    fontSize: 14, lineHeight: 1.7,
                    color: msg.role === "user" ? "#000" : "#e0e0e0",
                    fontWeight: msg.role === "user" ? 500 : 400,
                    whiteSpace: "pre-wrap",
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: `${skill.color}20`,
                    border: `1px solid ${skill.color}40`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 16,
                  }}>
                    {skill.emoji}
                  </div>
                  <div style={{
                    background: "#ffffff0d", border: `1px solid ${skill.color}22`,
                    borderRadius: "18px 18px 18px 4px",
                  }}>
                    <TypingIndicator color={skill.color} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{
              padding: "12px 16px 20px",
              background: "#00000040",
              backdropFilter: "blur(20px)",
              borderTop: `1px solid ${skill.color}15`,
              flexShrink: 0,
            }}>
              <div style={{
                display: "flex", gap: 10, alignItems: "flex-end",
                background: "#ffffff08",
                border: `1px solid ${skill.color}30`,
                borderRadius: 16, padding: "10px 14px",
              }}>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder={skill.placeholder}
                  rows={1}
                  style={{
                    flex: 1, background: "transparent",
                    border: "none", color: "#fff",
                    fontSize: 14, lineHeight: 1.6,
                    fontFamily: "DM Sans, sans-serif",
                    maxHeight: 120, overflow: "auto",
                    placeholderColor: "#444",
                  }}
                />
                <button
                  className="send-btn"
                  onClick={sendMessage}
                  disabled={loading || !input.trim()}
                  style={{
                    width: 38, height: 38, borderRadius: 12,
                    background: loading || !input.trim()
                      ? "#333"
                      : `linear-gradient(135deg, ${skill.color}, ${skill.color}aa)`,
                    border: "none", cursor: loading || !input.trim() ? "default" : "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, transition: "all 0.2s", flexShrink: 0,
                  }}
                >
                  {loading ? "⏳" : "➤"}
                </button>
              </div>
              <div style={{ fontSize: 11, color: "#333", textAlign: "center", marginTop: 8 }}>
                Enter to send • Shift+Enter for new line
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
