import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Heart,
  Sparkles,
  Star,
  ArrowRight,
  Gift,
  LockKeyhole,
  Trophy,
  RotateCcw,
  Music2,
  PartyPopper,
  MoonStar,
} from "lucide-react";
import "./App.css";

const questions = [
  {
    question: "What's the most important ingredient for a perfect day?",
    options: ["Good food 🍕", "Unlimited sleep 😴", "Good friends 💗", "All of the above ✨"],
    answer: 3,
  },
  {
    question: "What does a birthday girl deserve?",
    options: ["A boring day 😒", "All the happiness in the world 💖", "More homework 📚", "Extra chores 🧹"],
    answer: 1,
  },
  {
    question: "What should happen next?",
    options: ["More surprises 🎁", "More cake 🎂", "More happiness 🌸", "EVERYTHING! 🥳"],
    answer: 3,
  },
];

const starPositions = [
  { top: "17%", left: "15%" },
  { top: "30%", left: "75%" },
  { top: "65%", left: "25%" },
  { top: "72%", left: "80%" },
  { top: "45%", left: "48%" },
];

function App() {
  const [level, setLevel] = useState(0);
  const [question, setQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [stars, setStars] = useState([]);
  const [chestOpen, setChestOpen] = useState(false);

  const celebrate = () => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.65 },
      colors: ["#f3a6d0", "#c8a2ed", "#ffffff", "#f8d78d"],
    });
  };

  const nextLevel = () => {
    setLevel((current) => current + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chooseAnswer = (index) => {
    const updated = [...answers];
    updated[question] = index;
    setAnswers(updated);
  };

  const nextQuestion = () => {
    if (question < questions.length - 1) {
      setQuestion((current) => current + 1);
    } else {
      celebrate();
      nextLevel();
    }
  };

  const collectStar = (index) => {
    if (stars.includes(index)) return;

    const updated = [...stars, index];
    setStars(updated);

    if (updated.length === 5) {
      setTimeout(celebrate, 300);
    }
  };

  const resetGame = () => {
    setLevel(0);
    setQuestion(0);
    setAnswers([]);
    setStars([]);
    setChestOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="birthday-page">
      <div className="ambient-glow glow-one" />
      <div className="ambient-glow glow-two" />
      <div className="ambient-glow glow-three" />

      <div className="floating-layer">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="floating-item"
            style={{ left: `${(i * 9 + 4) % 100}%` }}
            animate={{
              y: ["105vh", "-10vh"],
              opacity: [0, 0.8, 0],
              rotate: [0, 30, -30, 0],
            }}
            transition={{
              duration: 8 + (i % 5),
              delay: i * 0.8,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {i % 2 === 0 ? <Heart /> : <Sparkles />}
          </motion.div>
        ))}
      </div>

      <nav className="top-nav">
        <div className="brand">
          <span className="brand-icon">
            <Heart size={17} fill="currentColor" />
          </span>
          <span>little moments</span>
        </div>

        <div className="nav-label">
          <Sparkles size={14} />
          <span>MADE WITH LOVE</span>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {level === 0 && (
          <motion.section
            key="welcome"
            className="game-screen hero"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="hero-content">
              <div className="birthday-tag">
                <Sparkles size={15} />
                THE MOST SPECIAL DAY
                <Sparkles size={15} />
              </div>

              <motion.div
                className="hero-heart"
                animate={{ scale: [1, 1.12, 1], rotate: [-5, 5, -5] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                💗
              </motion.div>

              <p className="greeting">A little surprise for</p>
              <h1>Hey, Happy Birthday <span>Vadakka!</span></h1>

              <p className="hero-description">
                Someone very special deserves a day
                filled with magic, happiness and
                a little bit of sparkle.
              </p>

              <div className="hero-divider">
                <span /><Heart size={15} fill="currentColor" /><span />
              </div>

              <p className="birthday-message">
                Today, the universe celebrates YOU.
              </p>

              <button className="start-button" onClick={nextLevel}>
                START YOUR QUEST <ArrowRight size={19} />
              </button>

              <p className="bottom-hint">
                <Music2 size={13} />
                A tiny world made just for you
              </p>
            </div>
          </motion.section>
        )}

        {level === 1 && (
          <motion.section
            key="quiz"
            className="game-screen"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <Progress level={1} />

            <div className="game-card">
              <div className="level-icon"><MoonStar size={32} /></div>
              <p className="eyebrow">LEVEL 01 · THE FUN QUIZ</p>
              <h2>Let's see what the birthday girl chooses!</h2>

              <div className="question-count">
                QUESTION {question + 1} / {questions.length}
              </div>

              <div className="quiz-progress">
                <div style={{ width: `${((question + 1) / questions.length) * 100}%` }} />
              </div>

              <h3>{questions[question].question}</h3>

              <div className="answer-list">
                {questions[question].options.map((option, index) => (
                  <button
                    key={index}
                    className={`answer-option ${answers[question] === index ? "selected" : ""}`}
                    onClick={() => chooseAnswer(index)}
                  >
                    <span>{option}</span>
                    <span className="answer-circle">
                      {answers[question] === index ? "✓" : ""}
                    </span>
                  </button>
                ))}
              </div>

              <button
                className="start-button"
                disabled={answers[question] === undefined}
                onClick={nextQuestion}
              >
                {question === 2 ? "FINISH QUIZ" : "NEXT QUESTION"}
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.section>
        )}

        {level === 2 && (
          <motion.section
            key="stars"
            className="game-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <Progress level={2} />

            <div className="game-card star-game">
              <div className="level-icon"><Star size={32} /></div>
              <p className="eyebrow">LEVEL 02 · COLLECT MAGIC</p>
              <h2>Catch the falling stars! ✨</h2>
              <p className="game-description">
                Five magical stars are hidden around this little world.
                Find and tap every one to unlock your treasure.
              </p>

              <div className="star-counter">
                <Star size={18} fill="#e5a8cb" />
                {stars.length} / 5 collected
              </div>

              <div className="star-field">
                {starPositions.map((position, index) => (
                  <motion.button
                    key={index}
                    className={`collectible-star ${stars.includes(index) ? "collected" : ""}`}
                    style={position}
                    disabled={stars.includes(index)}
                    onClick={() => collectStar(index)}
                    whileHover={{ scale: 1.3, rotate: 15 }}
                    whileTap={{ scale: 0.7 }}
                    animate={stars.includes(index) ? { scale: 0, opacity: 0 } : { y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: stars.includes(index) ? 0 : Infinity }}
                  >
                    <Star size={32} fill="currentColor" />
                  </motion.button>
                ))}
                <div className="star-field-center">✨</div>
              </div>

              {stars.length === 5 ? (
                <motion.button
                  className="start-button"
                  onClick={nextLevel}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  UNLOCK TREASURE <ArrowRight size={18} />
                </motion.button>
              ) : (
                <p className="bottom-hint">Tap the glowing stars to collect them!</p>
              )}
            </div>
          </motion.section>
        )}

        {level === 3 && (
          <motion.section
            key="treasure"
            className="game-screen"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <Progress level={3} />

            <div className="game-card treasure-card">
              <div className="level-icon"><Gift size={32} /></div>
              <p className="eyebrow">LEVEL 03 · THE MYSTERY GIFT</p>
              <h2>A little something is waiting...</h2>
              <p className="game-description">
                You've collected every star. Now it's time to discover
                what's inside your birthday treasure.
              </p>

              <motion.button
                className="treasure-chest"
                onClick={() => {
                  if (!chestOpen) {
                    setChestOpen(true);
                    celebrate();
                  }
                }}
                whileHover={{ scale: 1.08, rotate: -3 }}
                whileTap={{ scale: 0.95 }}
                animate={chestOpen ? { y: [0, -15, 0] } : { y: [0, -8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {chestOpen ? "🎁" : "🎀"}
              </motion.button>

              {chestOpen ? (
                <>
                  <motion.div
                    className="treasure-reveal"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <Sparkles size={20} />
                    <p>Your real gift is a reminder...</p>
                    <h3>You deserve all the beautiful things life has to offer. 💗</h3>
                  </motion.div>

                  <button className="start-button" onClick={nextLevel}>
                    OPEN YOUR FINAL GIFT <ArrowRight size={18} />
                  </button>
                </>
              ) : (
                <button className="start-button" onClick={() => {
                  setChestOpen(true);
                  celebrate();
                }}>
                  OPEN THE TREASURE <LockKeyhole size={18} />
                </button>
              )}
            </div>
          </motion.section>
        )}

        {level === 4 && (
          <motion.section
            key="final"
            className="game-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Progress level={4} />

            <div className="game-card final-card">
              <motion.div
                className="final-gift"
                animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                💌
              </motion.div>

              <p className="eyebrow">THE FINAL SURPRISE</p>
              <h2>Happy Birthday, Vadakkan! 💗</h2>

              <div className="letter">
                <p>Tisby Happy Birthday,</p>

                <p>
                  Happy Birthday Sunkee(Fake friend😂)! 🥳
                </p>

                <p>
                  Sukam anodi patti, engane oruthan evde ondannu polum avlu thirinju nokkanilla
                  paksshe marannatiladdi nee ennum set avyi vibe ayi erikatte 
                </p>

                <p>
                  Enthelum prblm indel ottak theerka arem depend akkalu self respect self love and be happy always.
                </p>

                <p>
                  Never stop being the wonderful person
                  you are. You deserve all the love and
                  happiness in the world.
                </p>

                <p>Have the most magical birthday ever! 🎂</p>

                <p className="letter-signature">
                  With lots of love, <br />
                  Your Fake Friend.💕
                </p>
              </div>

              <div className="final-celebration">
                <PartyPopper size={20} />
                <span>QUEST COMPLETED!</span>
                <Trophy size={20} />
              </div>

              <button className="start-button" onClick={() => {
                celebrate();
                setTimeout(celebrate, 700);
              }}>
                CELEBRATE AGAIN <Sparkles size={18} />
              </button>

              <button className="replay-button" onClick={resetGame}>
                <RotateCcw size={15} /> Play the quest again
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <footer className="page-footer">
        <span>♡</span>
        made with a little extra love
        <span>♡</span>
      </footer>
    </main>
  );
}

function Progress({ level }) {
  const stages = ["Welcome", "Quiz", "Stars", "Treasure", "Surprise"];

  return (
    <div className="progress-container">
      {stages.map((stage, index) => (
        <div className="progress-stage" key={stage}>
          <div className={`progress-dot ${index <= level ? "active" : ""}`}>
            {index < level ? "✓" : index + 1}
          </div>
          <span>{stage}</span>
        </div>
      ))}
    </div>
  );
}

export default App;