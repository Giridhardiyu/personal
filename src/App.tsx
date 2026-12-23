import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, Heart,
  HeartHandshake, Image as ImageIcon, Mail, Music2, Play, Send,
  Sparkles, Star, X
} from "lucide-react";

type Section = "welcome" | "apology" | "memories" | "reasons" | "promises" | "future" | "letters" | "final";

const navItems: { id: Section; label: string; number: string }[] = [
  { id: "welcome", label: "A little hello", number: "01" },
  { id: "apology", label: "From my heart", number: "02" },
  { id: "memories", label: "Our memories", number: "03" },
  { id: "reasons", label: "Why you", number: "04" },
  { id: "promises", label: "My promises", number: "05" },
  { id: "future", label: "Our someday", number: "06" },
  { id: "letters", label: "Open when…", number: "07" },
  { id: "final", label: "One last thing", number: "08" },
];

const reasons = [
  ["Your smile", "It has a way of making even an ordinary day feel a little brighter."],
  ["Your silly side", "The random things you say and do that make me laugh when I least expect it."],
  ["Your caring heart", "The little ways you notice people and make them feel important."],
  ["The way you are", "I don't need you to be anyone other than yourself."],
  ["Our little world", "The jokes, memories, and tiny traditions that belong only to us."],
  ["You inspire me", "You remind me that love should show up in actions, not just words."],
];

const promises = [
  "I will listen properly instead of brushing your feelings aside or getting defensive.",
  "I will make time for you and communicate when I am busy, instead of leaving you wondering.",
  "I will show effort consistently, not only when things are going wrong.",
  "I will check in, notice the little things, and make you feel included in my day.",
  "I will take responsibility when I hurt you and work on changing the behaviour.",
  "I will respect your feelings and give you space when you need it.",
];

const letters = [
  { title: "When you're angry with me", icon: "🌧️", body: "You are allowed to be upset. I won't tell you that you're overreacting. I want to understand what hurt you, and I am ready to listen whenever you feel comfortable talking." },
  { title: "When you miss me", icon: "🫂", body: "Imagine the biggest, warmest hug. I wish I could be right there beside you. Until then, please remember that distance doesn't make you less important to me." },
  { title: "When you're having a hard day", icon: "☁️", body: "You don't have to be cheerful or strong every second. Take a breath, be gentle with yourself, and remember that you deserve care too." },
  { title: "When you need a smile", icon: "🌷", body: "A tiny reminder: you are ridiculously cute, even when you're being dramatic. Especially then. (Yes, I am smiling while writing this.)" },
  { title: "When you doubt my love", icon: "💌", body: "I love you, Chinni. And I know love needs to be felt through consistent actions. I want my actions to make that clear, not leave you guessing." },
  { title: "When you can't sleep", icon: "🌙", body: "Put your phone down for a little while, get cosy, and let your mind rest. Sending you a soft goodnight kiss and a thousand tiny stars." },
];

const placeholderImages = [
  { label: "A favourite picture of us", src: "/media/signal-2026-12-22-15-13-45-396.jpg" },
  { label: "A day I wish I could replay", src: "/media/signal-2026-12-22-15-15-13-664.jpg" },
  { label: "Our funniest moment", src: "/media/signal-2026-12-22-15-16-01-294.jpg" },
  { label: "A little piece of forever", src: "/media/signal-2026-12-22-15-22-22-973.jpg" },
];

function FloatingDecor() {
  return (
    <div className="floating-decor" aria-hidden="true">
      {Array.from({ length: 15 }).map((_, i) => (
        <span key={i} style={{ left: `${(i * 17 + 4) % 100}%`, animationDelay: `${i * -1.7}s`, animationDuration: `${13 + (i % 5) * 2}s` }}>
          {i % 3 === 0 ? "♡" : i % 3 === 1 ? "✦" : "·"}
        </span>
      ))}
    </div>
  );
}

function App() {
  const [section, setSection] = useState<Section>("welcome");
  const [noCount, setNoCount] = useState(0);
  const [, setAnswer] = useState<"yes" | "not-yet" | null>(null);
  const [openLetter, setOpenLetter] = useState<number | null>(null);
  const [showNav, setShowNav] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const musicRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = async () => {
    const audio = musicRef.current;
    if (!audio) return;

    if (musicOn) {
      audio.pause();
      setMusicOn(false);
      return;
    }

    try {
      await audio.play();
      setMusicOn(true);
    } catch {
      setMusicOn(false);
    }
  };

  const go = (next: Section) => {
    setSection(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const nextSection = () => {
    const index = navItems.findIndex((item) => item.id === section);
    go(navItems[Math.min(index + 1, navItems.length - 1)].id);
  };
  const previousSection = () => {
    const index = navItems.findIndex((item) => item.id === section);
    go(navItems[Math.max(index - 1, 0)].id);
  };

  return (
    <main className="app-shell">
      <audio
        ref={musicRef}
        src="/media/Mayavi%20(From%20Bhoomi%202024).mp3"
        loop
        preload="metadata"
      />
      <FloatingDecor />
      <header className="topbar">
        <button className="brand" onClick={() => go("welcome")} aria-label="Back to beginning">
          <span className="brand-heart">♡</span> a little note for Chinni
        </button>
        <div className="top-actions">
          <button className="music-toggle" onClick={toggleMusic} title={musicOn ? "Pause our song" : "Play our song"}>
            <Music2 size={16} /> <span>{musicOn ? "Music on" : "Play music"}</span>
          </button>
          <button className="menu-toggle" onClick={() => setShowNav(!showNav)} aria-label="Toggle navigation">
            {showNav ? <X size={19} /> : <ChevronDown size={19} />}
          </button>
        </div>
      </header>

      {showNav && (
        <nav className="nav-popover">
          {navItems.map((item) => (
            <button key={item.id} onClick={() => { go(item.id); setShowNav(false); }}>
              <span>{item.number}</span>{item.label}
            </button>
          ))}
        </nav>
      )}

      <div className="progress-wrap">
        <div className="progress-track">
          <motion.div className="progress-fill" animate={{ width: `${((navItems.findIndex((item) => item.id === section) + 1) / 8) * 100}%` }} />
        </div>
        <span>{String(navItems.findIndex((item) => item.id === section) + 1).padStart(2, "0")} / 08</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={section}
          className="page-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.38, ease: "easeOut" }}
        >
          {section === "welcome" && (
            <section className="hero section-center">
              <div className="eyebrow"><Sparkles size={14} /> made with a little extra love</div>
              <div className="hero-art">
                <motion.div className="heart-orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}>♡</motion.div>
                <motion.div className="heart-orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}>✧</motion.div>
                <motion.div className="envelope" animate={{ y: [0, -9, 0], rotate: [0, 1.5, 0] }} transition={{ duration: 3.2, repeat: Infinity }}>
                  <div className="envelope-flap" />
                  <Mail size={58} strokeWidth={1.15} />
                  <span className="envelope-seal">♡</span>
                </motion.div>
                <span className="art-spark spark-a">✦</span><span className="art-spark spark-b">♡</span>
              </div>
              <p className="script-line">For my favourite human</p>
              <h1>Hey, <em>Chinni.</em></h1>
              <p className="hero-copy">I made a little something for you. No big speeches at first… just a small space where I can tell you what is in my heart. 🥺</p>
              <div className="question-card">
                <span className="tiny-label">a tiny question before we begin</span>
                <h2>Do you still love me? <span>♡</span></h2>
                <p className="muted">You can be honest. I promise to listen.</p>
                <div className="answer-row">
                  <button className="btn btn-primary" onClick={() => { setAnswer("yes"); go("apology"); }}>YES, silly ♡</button>
                  <button className="btn btn-soft" onMouseEnter={() => setNoCount((n) => n + 1)} onClick={() => { setAnswer("not-yet"); go("apology"); }}>
                    {noCount > 1 ? "I'm still upset 😤" : "Not right now"}
                  </button>
                </div>
                {noCount > 0 && <p className="gentle-note">No pressure, Chinni. Your feelings matter more than a button. ♡</p>}
              </div>
              <span className="scroll-hint"><ArrowDown size={15} /> a little love note, just for you</span>
            </section>
          )}

          {section === "apology" && (
            <section className="narrow-section">
              <div className="section-kicker">02 · from my heart</div>
              <p className="script-line">I owe you more than a sorry</p>
              <h1 className="section-title">I'm truly <em>sorry.</em></h1>
              <div className="letter-paper">
                <div className="paper-stamp">♡</div>
                <p>My Chinni,</p>
                <p>I know I haven't been caring for you the way you deserve. There were times when I made you feel ignored, and I didn't put in the effort that you needed from me. I understand why that hurt you.</p>
                <p>You shouldn't have to keep asking for my time, attention, or care. You shouldn't have to wonder whether you matter to me. I am sorry that my actions made you feel that way.</p>
                <p>I don't want to make excuses or cover this up with sweet words. I want to take responsibility. I know that saying sorry is only the beginning; what matters is what I do differently from here.</p>
                <p>You are important to me, Chinni. I love the little world we have built, and I don't want you to feel alone inside it. I want to listen better, be more present, and show you through consistent effort that you are loved and valued.</p>
                <p>I'm not asking you to stop being upset immediately or to forget what happened. Take the time you need. I just want you to know that I see where I went wrong, and I want to do better.</p>
                <p className="signature">With all my love,<br />your person ♡</p>
              </div>
              <div className="soft-callout"><HeartHandshake size={21} /><span><strong>One thing I want you to know:</strong> You are not asking for too much by wanting care, attention, and effort. Those things should be part of how I love you.</span></div>
              <PageControls onBack={previousSection} onNext={nextSection} next="See our little universe" />
            </section>
          )}

          {section === "memories" && (
            <section className="wide-section">
              <div className="section-kicker">03 · our little universe</div>
              <p className="script-line">Little moments, big feelings</p>
              <h1 className="section-title">Our <em>memories.</em></h1>
              <p className="section-intro">A few moments that make our little story feel so special.</p>
              <div className="memory-grid">
                {placeholderImages.map((item, i) => (
                  <div className={`memory-card memory-${i + 1}`} key={item.label}>
                    <div className="memory-image"><img src={item.src} alt={item.label} /></div>
                    <p>{item.label}</p><span className="memory-caption">our kind of magic ♡</span>
                  </div>
                ))}
              </div>
              <div className="memory-video">
                <div className="video-heading"><div className="video-icon"><Play size={25} fill="currentColor" /></div><div><strong>Our little movie</strong><p>One of our favourite moments.</p></div></div>
                <video controls preload="metadata" poster="/media/signal-2026-12-22-15-13-45-396.jpg">
                  <source src="/media/signal-2026-12-22-15-25-45-071.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="soft-callout"><Music2 size={21} /><span><strong>Our soundtrack:</strong> “Mayavi” is playing when you turn the music on.</span></div>
              <PageControls onBack={previousSection} onNext={nextSection} next="A few reasons why you" />
            </section>
          )}

          {section === "reasons" && (
            <section className="wide-section">
              <div className="section-kicker">04 · a little reminder</div>
              <p className="script-line">In case I don't say it enough</p>
              <h1 className="section-title">Why it's <em>you.</em></h1>
              <p className="section-intro">Tap each little card. Add your own specific memories and details to make these feel unmistakably hers.</p>
              <div className="reason-grid">
                {reasons.map(([title, body], i) => (
                  <motion.div className="reason-card" key={title} whileHover={{ y: -5, rotate: i % 2 ? 1 : -1 }} transition={{ type: "spring", stiffness: 240 }}>
                    <span className="reason-number">0{i + 1}</span><Heart size={19} className="reason-heart" />
                    <h3>{title}</h3><p>{body}</p>
                  </motion.div>
                ))}
              </div>
              <PageControls onBack={previousSection} onNext={nextSection} next="My promises to you" />
            </section>
          )}

          {section === "promises" && (
            <section className="narrow-section">
              <div className="section-kicker">05 · not just words</div>
              <p className="script-line">Little things I want to do better</p>
              <h1 className="section-title">My promises <em>to you.</em></h1>
              <p className="section-intro">I know promises mean nothing if I don't follow through. These are reminders for me to turn love into everyday actions.</p>
              <div className="promise-list">
                {promises.map((promise, i) => (
                  <motion.div className="promise-item" key={promise} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                    <span className="promise-check"><Check size={16} /></span><p>{promise}</p>
                  </motion.div>
                ))}
              </div>
              <div className="promise-footnote"><Star size={18} /> I won't expect you to trust a list. I want to earn that trust with time and consistency.</div>
              <PageControls onBack={previousSection} onNext={nextSection} next="Dreaming of our someday" />
            </section>
          )}

          {section === "future" && (
            <section className="wide-section">
              <div className="section-kicker">06 · our someday</div>
              <p className="script-line">A thousand little tomorrows</p>
              <h1 className="section-title">Things I still want to <em>do with you.</em></h1>
              <p className="section-intro">Not a perfect fairytale. Just a life with more shared laughs, honest conversations, and ordinary days together.</p>
              <div className="dream-grid">
                {[
                  ["🌅", "Watch a sunrise", "Wake up early, find a pretty place, and watch the world get brighter."],
                  ["🚗", "Take a random drive", "No strict plan. Just music, snacks, silly talks, and you beside me."],
                  ["🍝", "Cook together", "Make a mess in the kitchen and probably laugh more than we cook."],
                  ["🌍", "Explore somewhere new", "Collect places, pictures, and stories that are ours."],
                  ["🎬", "Have cosy movie nights", "A blanket, our favourite snacks, and you choosing the movie."],
                  ["🏡", "Enjoy ordinary days", "The simple everyday moments that turn a place into home."],
                ].map(([emoji, title, body]) => (
                  <div className="dream-card" key={title}><span>{emoji}</span><h3>{title}</h3><p>{body}</p></div>
                ))}
              </div>
              <PageControls onBack={previousSection} onNext={nextSection} next="Letters for different days" />
            </section>
          )}

          {section === "letters" && (
            <section className="wide-section">
              <div className="section-kicker">07 · saved with love</div>
              <p className="script-line">A little note for every kind of day</p>
              <h1 className="section-title">Open <em>when…</em></h1>
              <p className="section-intro">Choose an envelope, Chinni. There's a little note waiting inside each one.</p>
              <div className="envelope-grid">
                {letters.map((letter, i) => (
                  <button className={`letter-card ${openLetter === i ? "selected" : ""}`} key={letter.title} onClick={() => setOpenLetter(openLetter === i ? null : i)}>
                    <span className="letter-emoji">{letter.icon}</span><strong>{letter.title}</strong><span className="open-label">{openLetter === i ? "close note" : "open note ↗"}</span>
                  </button>
                ))}
              </div>
              <AnimatePresence>
                {openLetter !== null && (
                  <motion.div className="opened-letter" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}>
                    <button className="close-note" onClick={() => setOpenLetter(null)} aria-label="Close letter"><X size={18} /></button>
                    <span>{letters[openLetter].icon}</span><h3>{letters[openLetter].title}</h3><p>{letters[openLetter].body}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              <PageControls onBack={previousSection} onNext={nextSection} next="One last thing" />
            </section>
          )}

          {section === "final" && (
            <section className="hero final-hero section-center">
              <div className="section-kicker">08 · one last thing</div>
              <motion.div className="final-heart" animate={{ scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <Heart size={88} fill="currentColor" strokeWidth={1} />
                <span>♡</span>
              </motion.div>
              <p className="script-line">If there's one thing I hope you remember…</p>
              <h1>I choose <em>us.</em></h1>
              <p className="hero-copy">Not just the happy, easy days. I want to show up on the difficult days too — with patience, care, honesty, and effort. I know I have to prove that through the way I treat you.</p>
              <div className="final-note">
                <h2>Can we take a fresh step forward, at your pace? ♡</h2>
                <p>You don't have to answer right now. I want to hear how you feel, whenever you're ready.</p>
                <div className="final-actions">
                  <a className="btn btn-primary" href="https://wa.me/?text=I%20read%20your%20little%20website%20%F0%9F%92%97" target="_blank" rel="noreferrer"><Send size={16} /> I want to talk</a>
                  <button className="btn btn-soft" onClick={() => go("welcome")}><Heart size={16} /> Read it again</button>
                </div>
              </div>
              <p className="final-signoff">made with love, for my Chinni <span>♡</span></p>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {section !== "welcome" && section !== "final" && (
        <div className="bottom-nav">
          <button className="back-link" onClick={previousSection}><ArrowLeft size={16} /> Back</button>
          <span className="bottom-dots">{navItems.map((item) => <button key={item.id} className={item.id === section ? "active" : ""} onClick={() => go(item.id)} aria-label={`Go to ${item.label}`} />)}</span>
          <button className="next-link" onClick={nextSection}>Next <ArrowRight size={16} /></button>
        </div>
      )}
      <footer className="site-footer">a tiny corner of the internet, made just for you <span>♡</span></footer>
    </main>
  );
}

function PageControls({ onBack, onNext, next }: { onBack: () => void; onNext: () => void; next: string }) {
  return (
    <div className="page-controls">
      <button className="back-link" onClick={onBack}><ArrowLeft size={16} /> Back</button>
      <button className="btn btn-primary" onClick={onNext}>{next} <ArrowRight size={16} /></button>
    </div>
  );
}

export default App;
