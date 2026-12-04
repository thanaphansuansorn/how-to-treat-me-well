import { useMemo, useState } from "react";
import Character, { publicAsset } from "./components/Character";

type AnswerKey = "pace" | "support" | "contact" | "recharge";
type Mood = "calm" | "happy" | "energetic";

type Option = {
  value: string;
  title: string;
  note: string;
};

type Question = {
  key: AnswerKey;
  eyebrow: string;
  title: string;
  helper: string;
  options: Option[];
};

const COLORS = [
  { name: "ฟ้าทะเล", value: "#57c8cf", ink: "#173b51" },
  { name: "ชมพูเชอร์เบต", value: "#f486a5", ink: "#55283b" },
  { name: "เหลืองแดด", value: "#ffd638", ink: "#4c3911" },
  { name: "ม่วงลาเวนเดอร์", value: "#a890d9", ink: "#342654" },
  { name: "เขียวใบไม้", value: "#88c789", ink: "#1f432d" },
];

const QUESTIONS: Question[] = [
  {
    key: "pace",
    eyebrow: "จังหวะของฉัน",
    title: "เวลาเจอเรื่องใหม่ ฉันมักจะ...",
    helper: "เลือกข้อที่ใกล้ตัวคุณที่สุด ไม่ต้องคิดนาน",
    options: [
      { value: "slow", title: "ขอเวลาดูก่อน", note: "ค่อย ๆ ทำความเข้าใจ แล้วค่อยตัดสินใจ" },
      { value: "together", title: "ชวนกันลอง", note: "มีเพื่อนร่วมทางแล้วมั่นใจขึ้น" },
      { value: "jump", title: "กระโดดเข้าใส่เลย", note: "เรียนรู้ได้ดีที่สุดจากการลงมือ" },
    ],
  },
  {
    key: "support",
    eyebrow: "วันที่ใจไม่ไหว",
    title: "ถ้าฉันดูเงียบหรือเหนื่อย...",
    helper: "คนรอบตัวช่วยแบบไหนแล้วรู้สึกดีที่สุด",
    options: [
      { value: "listen", title: "ฟังฉันก่อน", note: "ยังไม่ต้องรีบแก้ แค่อยู่ตรงนี้ก็พอ" },
      { value: "space", title: "ให้พื้นที่นิดหนึ่ง", note: "ฉันจะกลับมาเมื่อพร้อม" },
      { value: "help", title: "ช่วยให้เป็นรูปธรรม", note: "ถามได้เลยว่ามีอะไรให้ช่วยบ้าง" },
    ],
  },
  {
    key: "contact",
    eyebrow: "วิธีเข้าหากัน",
    title: "อยากชวนฉันคุย เริ่มแบบไหนดี?",
    helper: "ช่องทางเล็ก ๆ ก็เปลี่ยนความรู้สึกได้",
    options: [
      { value: "text", title: "ส่งข้อความมาก่อน", note: "ฉันมีเวลาตั้งตัวและเรียบเรียงคำตอบ" },
      { value: "direct", title: "พูดตรง ๆ ได้เลย", note: "ชัดเจน เป็นกันเอง ไม่ต้องอ้อม" },
      { value: "activity", title: "ชวนทำอะไรด้วยกัน", note: "บทสนทนาไหลลื่นเมื่อมือไม่ว่าง" },
    ],
  },
  {
    key: "recharge",
    eyebrow: "พลังงานของฉัน",
    title: "อะไรช่วยเติมแบตให้ฉัน?",
    helper: "เลือกพื้นที่ที่ทำให้คุณกลับมาเป็นตัวเอง",
    options: [
      { value: "solo", title: "เวลาเงียบ ๆ คนเดียว", note: "ได้พักจากเสียงรอบตัวและจัดระเบียบใจ" },
      { value: "close", title: "คนสนิทไม่กี่คน", note: "วงเล็ก ๆ ที่ไม่ต้องพยายามมาก" },
      { value: "outside", title: "ออกไปเจอสิ่งใหม่", note: "สถานที่ ผู้คน และไอเดียใหม่เติมไฟให้ฉัน" },
    ],
  },
];

// How "energetic" each option feels, used to pick which character mood to show on the result page.
const ENERGY: Record<AnswerKey, Record<string, number>> = {
  pace: { slow: 0, together: 1, jump: 2 },
  support: { listen: 0, space: 1, help: 2 },
  contact: { text: 0, direct: 1, activity: 2 },
  recharge: { solo: 0, close: 1, outside: 2 },
};

const MOOD_LABEL: Record<Mood, string> = {
  calm: "สงบ",
  happy: "อบอุ่น",
  energetic: "มีพลัง",
};

function getMood(answers: Partial<Record<AnswerKey, string>>): Mood {
  const score = QUESTIONS.reduce((total, item) => {
    const value = answers[item.key] ?? item.options[0].value;
    return total + ENERGY[item.key][value];
  }, 0);
  if (score <= 2) return "calm";
  if (score <= 5) return "happy";
  return "energetic";
}

const summaryText: Record<AnswerKey, Record<string, string>> = {
  pace: {
    slow: "ให้เวลาฉันสังเกตและคิดก่อน ไม่เร่งให้ตอบทันที",
    together: "ชวนฉันลองไปด้วยกัน การมีเพื่อนร่วมทางทำให้เริ่มง่ายขึ้น",
    jump: "เปิดพื้นที่ให้ฉันได้ลองจริง แล้วค่อยช่วยกันปรับระหว่างทาง",
  },
  support: {
    listen: "วันที่หนักใจ รับฟังโดยยังไม่ต้องรีบเสนอทางแก้",
    space: "ถ้าฉันเงียบ ให้พื้นที่สักพัก แล้วค่อยกลับมาถามใหม่อย่างอ่อนโยน",
    help: "ถามตรง ๆ ว่าอยากให้ช่วยอะไร และช่วยแบ่งเรื่องใหญ่ให้เล็กลง",
  },
  contact: {
    text: "เริ่มต้นด้วยข้อความสั้น ๆ เพื่อให้ฉันมีเวลาเตรียมตัว",
    direct: "สื่อสารตรงไปตรงมา ชัดเจน และเป็นกันเองกับฉันได้เลย",
    activity: "ชวนทำกิจกรรมง่าย ๆ ด้วยกัน บทสนทนาจะค่อย ๆ เกิดขึ้นเอง",
  },
  recharge: {
    solo: "เคารพเวลาส่วนตัว เพราะความเงียบคือวิธีที่ฉันชาร์จพลัง",
    close: "วงเล็กและบรรยากาศสบาย ๆ ทำให้ฉันเป็นตัวเองได้มากที่สุด",
    outside: "ชวนฉันไปเห็นสิ่งใหม่ ๆ เมื่ออยากช่วยปลุกพลังและไอเดีย",
  },
};

function ArrowIcon({ direction = "right" }: { direction?: "right" | "left" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "left" ? "rotate-180" : ""}
      fill="none"
      height="20"
      viewBox="0 0 24 24"
      width="20"
    >
      <path
        d="M5 12h14M14 6l6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="19" viewBox="0 0 24 24" width="19">
      <path
        d="m5 12 4.5 4.5L19 7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.6"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="15" viewBox="0 0 24 24" width="15">
      <path
        d="m5 5 14 14M19 5 5 19"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.2"
      />
    </svg>
  );
}

function DoodleSpark({ className }: { className: string }) {
  return <span aria-hidden="true" className={`doodle-spark ${className}`} />;
}

function App() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [answers, setAnswers] = useState<Partial<Record<AnswerKey, string>>>({});
  const [keywords, setKeywords] = useState<string[]>([]);
  const [keywordInput, setKeywordInput] = useState("");
  const [note, setNote] = useState("");
  const [storyOpen, setStoryOpen] = useState(false);

  const totalSteps = 6;
  const question = step >= 2 && step <= 5 ? QUESTIONS[step - 2] : null;
  const isResult = step === 7;

  const addKeyword = () => {
    const clean = keywordInput.trim().replace(/^#/, "");
    if (clean && keywords.length < 5 && !keywords.includes(clean)) {
      setKeywords([...keywords, clean]);
    }
    setKeywordInput("");
  };

  const guide = useMemo(() => {
    return QUESTIONS.map(
      (item) => summaryText[item.key][answers[item.key] ?? item.options[0].value],
    );
  }, [answers]);

  const mood = useMemo(() => getMood(answers), [answers]);

  const restart = () => {
    setStep(0);
    setName("");
    setColor(COLORS[0]);
    setAnswers({});
    setKeywords([]);
    setKeywordInput("");
    setNote("");
    setStoryOpen(false);
  };

  if (step === 0) {
    return (
      <main className="app-shell landing">
        <p className="site-credit">©honeyluanrx * This project is created by Miss Thanaphan Suansorn.</p>
        <DoodleSpark className="spark-one" />
        <DoodleSpark className="spark-two" />
        <div className="scribble scribble-one" aria-hidden="true" />
        <section className="landing-copy">
          <p className="tiny-label">A TINY GUIDE TO UNDERSTANDING ME</p>
          <h1>
            <img alt="How to treat me well?" src={publicAsset("title.png")} />
          </h1>
          <img
            alt="How to treat me well?"
            className="landing-wordmark-mobile"
            src={publicAsset("title-compact.png")}
          />
          <div className="landing-readability-card">
            <p className="intro">มาทำคู่มือฉบับสั้นที่ช่วยให้คนอื่นเข้าใจวิธีเข้าหา ดูแล และอยู่ข้าง ๆ คุณได้ดีขึ้น</p>
            <button className="primary-button" onClick={() => setStep(1)} type="button">
              เริ่มทำคู่มือ
              <ArrowIcon />
            </button>
            <p className="time-note">6 คำถาม · ใช้เวลาประมาณ 2 นาที</p>
          </div>
        </section>

        <section className="hero-character" aria-hidden="true">
          <Character
            alt=""
            bounce
            className="hero-character-img"
            entrance
            height={505}
            src={publicAsset("characters/idle.webp")}
            width={440}
          />
          <span className="hero-tagline">Whoever is going to love me!</span>
        </section>
      </main>
    );
  }

  if (isResult) {
    return (
      <>
        <main className="app-shell result-page">
          <p className="site-credit">©honeyluanrx * This project is created by Miss Thanaphan Suansorn.</p>
          <header className="topbar">
            <button className="wordmark" onClick={restart} type="button">
              HOW TO TREAT ME WELL
            </button>
            <span className="done-label">
              <CheckIcon /> คู่มือเสร็จแล้ว
            </span>
          </header>

          <section className="result-layout">
            <div className="result-intro">
              <p className="tiny-label">YOUR MINI GUIDE IS READY</p>
              <h1>
                นี่คือวิธีดูแล
                <br />
                <span>{name}</span> ให้ดี
              </h1>
              <p>บันทึกหรือส่งคู่มือนี้ให้คนที่คุณอยากให้เข้าใจคุณมากขึ้น</p>
              <div className="result-actions">
                <button className="primary-button" onClick={() => setStoryOpen(true)} type="button">
                  บันทึกเป็น IG Story
                  <ArrowIcon />
                </button>
                <button className="text-button" onClick={() => setStep(1)} type="button">
                  แก้ไขคำตอบ
                </button>
              </div>
            </div>

            <article
              className="guide-card"
              style={{ "--accent": color.value, "--accent-ink": color.ink } as React.CSSProperties}
            >
              <div className="guide-binding" aria-hidden="true">
                {Array.from({ length: 9 }).map((_, index) => (
                  <span key={index} />
                ))}
              </div>
              <Character
                alt={`คาแรกเตอร์ของคุณในอารมณ์ ${MOOD_LABEL[mood]}`}
                bounce
                className="result-character guide-character-corner"
                height={330}
                src={publicAsset(`characters/${mood}.png`)}
                width={308}
              />
              <div className="guide-heading">
                <p>THE SHORT &amp; HONEST GUIDE</p>
                <h2>
                  HOW TO TREAT
                  <br />
                  <strong>{name.toUpperCase()}</strong> WELL
                </h2>
              </div>
              <div className="guide-rule" />
              <ol className="guide-list">
                {guide.map((line, index) => (
                  <li key={line}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{line}</p>
                  </li>
                ))}
              </ol>
              <div className="keyword-row">
                <span>MY KEYWORDS</span>
                <div>
                  {(keywords.length ? keywords : ["กำลังค้นหาตัวเอง"]).map((word) => (
                    <b key={word}>#{word}</b>
                  ))}
                </div>
              </div>
              <p className="guide-footer">คู่มือดูแลกัน ♡</p>
              <div className="sticky-note">
                <p className="sticky-note-label">PERSONAL NOTE</p>
                <textarea
                  className="sticky-note-input"
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="เขียนโน้ตถึงกันตรงนี้ได้เลย..."
                  value={note}
                />
              </div>
            </article>
          </section>
          <button className="restart-button" onClick={restart} type="button">
            เริ่มทำใหม่อีกครั้ง
          </button>
        </main>
        {storyOpen && (
          <div className="story-overlay" role="dialog" aria-modal="true">
            <button
              aria-label="ปิด"
              className="story-close"
              onClick={() => setStoryOpen(false)}
              type="button"
            >
              <XIcon />
            </button>
            <div
              className="story-card"
              style={{ "--accent": color.value, "--accent-ink": color.ink } as React.CSSProperties}
            >
              <p className="story-wordmark">HOW TO TREAT ME WELL</p>
              <Character
                alt={`คาแรกเตอร์ของคุณในอารมณ์ ${MOOD_LABEL[mood]}`}
                className="result-character story-character"
                entrance={false}
                floating={false}
                height={240}
                src={publicAsset(`characters/${mood}.png`)}
                width={222}
              />
              <h2 className="story-heading">
                <img alt="How to" className="story-heading-img" src={publicAsset("heading/how-to.png")} />
                <img alt="treat" className="story-heading-img" src={publicAsset("heading/treat.png")} />
                <strong>{name || "me"}</strong>
                <img alt="well" className="story-heading-img" src={publicAsset("heading/well.png")} />
              </h2>
              <ol className="story-list">
                {guide.map((line, index) => (
                  <li key={line}>
                    <span>{index + 1}</span>
                    <p>{line}</p>
                  </li>
                ))}
              </ol>
              <div className="story-keywords">
                {(keywords.length ? keywords : ["กำลังค้นหาตัวเอง"]).map((word) => (
                  <b key={word}>#{word}</b>
                ))}
              </div>
              <p className="story-footer">คู่มือดูแลกัน ♡</p>
              <p className="story-signature">by Thanaphan Suansorn</p>
            </div>
            <p className="story-hint">แคปหน้าจอตรงนี้เพื่อบันทึกเป็นรูป แล้วแชร์ขึ้น IG Story ได้เลย</p>
          </div>
        )}
      </>
    );
  }

  const canContinue =
    (step === 1 && name.trim().length > 0) ||
    (question && Boolean(answers[question.key])) ||
    step === 6;

  return (
    <main className="app-shell questionnaire">
      <p className="site-credit">©honeyluanrx * This project is created by Miss Thanaphan Suansorn.</p>
      <header className="topbar">
        <button className="wordmark" onClick={() => setStep(0)} type="button">
          HOW TO TREAT ME WELL
        </button>
        <span className="step-count">
          STEP {Math.min(step, totalSteps)} / {totalSteps}
        </span>
      </header>

      <div
        className="progress-track"
        aria-label={`ขั้นตอนที่ ${Math.min(step, totalSteps)} จาก ${totalSteps}`}
      >
        <span style={{ width: `${(Math.min(step, totalSteps) / totalSteps) * 100}%` }} />
      </div>

      <section className="question-card">
        <div className="card-pin" aria-hidden="true" />
        {step === 1 && (
          <>
            <p className="question-eyebrow">มาเริ่มจากตัวคุณ</p>
            <h1>อยากให้เราเรียกคุณว่าอะไร?</h1>
            <p className="question-helper">ชื่อนี้จะอยู่บนหน้าปกคู่มือของคุณ</p>
            <label className="name-field">
              <span>YOUR NAME</span>
              <input
                autoFocus
                maxLength={24}
                onChange={(event) => setName(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && name.trim() && setStep(2)}
                placeholder="พิมพ์ชื่อเล่นของคุณ..."
                value={name}
              />
            </label>
            <div className="color-section">
              <p>เลือกสีที่ให้ความรู้สึกเป็นคุณ</p>
              <div className="color-list">
                {COLORS.map((item) => (
                  <button
                    aria-label={item.name}
                    aria-pressed={color.value === item.value}
                    className={color.value === item.value ? "color-dot selected" : "color-dot"}
                    key={item.name}
                    onClick={() => setColor(item)}
                    style={{ background: item.value }}
                    title={item.name}
                    type="button"
                  >
                    {color.value === item.value && <CheckIcon />}
                  </button>
                ))}
              </div>
            </div>
            <div className="corner-character">
              <Character
                alt="คาแรกเตอร์ของคุณกำลังรอคำตอบ"
                className="result-character-idle"
                height={193}
                src={publicAsset("characters/idle.webp")}
                width={210}
              />
            </div>
          </>
        )}

        {question && (
          <>
            <p className="question-eyebrow">{question.eyebrow}</p>
            <h1>{question.title}</h1>
            <p className="question-helper">{question.helper}</p>
            <div className="option-list">
              {question.options.map((option) => {
                const selected = answers[question.key] === option.value;
                return (
                  <button
                    aria-pressed={selected}
                    className={selected ? "option-card selected" : "option-card"}
                    key={option.value}
                    onClick={() => setAnswers({ ...answers, [question.key]: option.value })}
                    type="button"
                  >
                    <span className="option-checkbox">{selected && <XIcon />}</span>
                    <span className="option-copy">
                      <strong>{option.title}</strong>
                      <small>{option.note}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === 6 && (
          <>
            <p className="question-eyebrow">คำสุดท้ายจากคุณ</p>
            <h1>ถ้าเป็นคุณ จะนิยามตัวเองว่า...</h1>
            <p className="question-helper">ใส่คีย์เวิร์ดสั้น ๆ ไม่เกิน 5 คำ เพื่อเติมบุคลิกให้คู่มือ</p>
            <div className="keyword-input-wrap">
              <span>#</span>
              <input
                autoFocus
                disabled={keywords.length >= 5}
                maxLength={18}
                onChange={(event) => setKeywordInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addKeyword();
                  }
                }}
                placeholder={keywords.length >= 5 ? "ครบ 5 คำแล้ว" : "เช่น ชอบความชัดเจน"}
                value={keywordInput}
              />
              <button disabled={!keywordInput.trim()} onClick={addKeyword} type="button">
                เพิ่ม
              </button>
            </div>
            <div className="keyword-list">
              {keywords.map((word) => (
                <button
                  key={word}
                  onClick={() => setKeywords(keywords.filter((item) => item !== word))}
                  type="button"
                >
                  #{word} <span aria-hidden="true">×</span>
                </button>
              ))}
            </div>
            <p className="keyword-count">{keywords.length} / 5 คำ</p>
          </>
        )}
      </section>

      <nav className="question-nav">
        <button className="back-button" onClick={() => setStep(step - 1)} type="button">
          <ArrowIcon direction="left" /> ย้อนกลับ
        </button>
        <button
          className="primary-button"
          disabled={!canContinue}
          onClick={() => setStep(step === 6 ? 7 : step + 1)}
          type="button"
        >
          {step === 6 ? "สร้างคู่มือของฉัน" : "ไปต่อ"}
          <ArrowIcon />
        </button>
      </nav>
    </main>
  );
}

export default App;
