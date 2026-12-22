import { Link } from "react-router-dom";
import {
  IconArrowRight,
  IconCheck,
  IconClock,
  IconEye,
  IconPen,
  IconSpark,
  IconX,
} from "../components/Icons";

const STEPS = [
  {
    n: "01",
    title: "Identify concerns",
    vi: "Xác định vấn đề quan sát được",
    desc: "Describe the observed learning, emotional, social or behavioural difficulties. Avoid unsupported diagnoses.",
    viDesc:
      "Mô tả khó khăn quan sát được về học tập, cảm xúc, xã hội hoặc hành vi (thu mình, nộp bài muộn, mất hứng thú…). Không chẩn đoán khi chưa đủ căn cứ.",
    tone: "indigo",
  },
  {
    n: "02",
    title: "Assess needs and safety",
    vi: "Đánh giá nhu cầu & an toàn",
    desc: "Explain how to gather information from the student, teachers, family and relevant records; consider immediate safety.",
    viDesc:
      "Thu thập thông tin từ nhiều nguồn: gặp riêng học sinh, trao đổi với giáo viên, phụ huynh và xem hồ sơ liên quan. Kiểm tra an toàn ngay nếu có dấu hiệu nguy cơ.",
    tone: "teal",
  },
  {
    n: "03",
    title: "Support and collaborate",
    vi: "Hỗ trợ & phối hợp",
    desc: "Suggest practical strategies and explain the roles of relevant adults and the student.",
    viDesc:
      "Đề xuất chiến lược thực tế, khả thi và làm rõ vai trò của học sinh, giáo viên, phụ huynh, nhà tham vấn…",
    tone: "coral",
  },
  {
    n: "04",
    title: "Monitor and adjust",
    vi: "Theo dõi & điều chỉnh",
    desc: "Identify indicators of progress and explain when support should be reviewed.",
    viDesc:
      "Nêu chỉ báo tiến bộ (kết quả học tập, chuyên cần, tâm trạng…) và thời điểm rà soát, điều chỉnh kế hoạch.",
    tone: "gold",
  },
];

const USEFUL_LANGUAGE = [
  { phrase: "These signs may suggest…", vi: "Những dấu hiệu này có thể gợi ý rằng…" },
  { phrase: "Further assessment is needed to clarify…", vi: "Cần đánh giá thêm để làm rõ…" },
  { phrase: "I would first meet the student privately and…", vi: "Trước tiên tôi sẽ gặp riêng học sinh và…" },
  { phrase: "Information should be collected from…", vi: "Thông tin nên được thu thập từ…" },
  { phrase: "Teachers could provide…", vi: "Giáo viên có thể cung cấp / áp dụng…" },
  { phrase: "Through consultation, teachers and parents could…", vi: "Thông qua tư vấn – hợp tác, giáo viên và phụ huynh có thể…" },
  { phrase: "The team should monitor… and adjust the plan if necessary.", vi: "Nhóm nên theo dõi… và điều chỉnh kế hoạch nếu cần thiết." },
];

const QUALITY_ITEMS = [
  { en: "Relevant professional content", vi: "Nội dung liên quan trực tiếp đến tình huống được nêu." },
  { en: "Accurate terminology", vi: "Dùng đúng thuật ngữ tâm lý học (distress, accommodation, referral, progress monitoring…)." },
  { en: "Clear organisation", vi: "Bố cục 4 phần rõ ràng, mỗi đoạn một ý chính." },
  { en: "Logical connections", vi: "Dùng từ nối logic: however, therefore, in addition, meanwhile…" },
  { en: "Understandable grammar", vi: "Câu văn dễ hiểu, ưu tiên câu vừa phải thay vì quá phức tạp." },
  { en: "Cautious language", vi: "Dùng may, might, could, appears to, suggests… khi bằng chứng chưa đầy đủ." },
];

const GRAMMAR_FOCUS = [
  "Modal verbs",
  "Conditional clauses",
  "Subject–verb agreement",
  "Tense",
  "Articles",
  "Prepositions",
  "Word formation",
  "Linking expressions",
];

const PLAN_STEPS = [
  {
    time: "3 min",
    title: "Plan",
    vi: "Gạch nhanh 4 phần: concerns → assess → support → monitor. Chọn 2–3 ý chính và thuật ngữ sẽ dùng.",
    pct: 12,
    tone: "indigo",
  },
  {
    time: "19 min",
    title: "Write",
    vi: "Viết trọn bài từ 4–5 đoạn ngắn theo khung đã lên; giữ giọng điệu chuyên môn, thận trọng.",
    pct: 76,
    tone: "coral",
  },
  {
    time: "3 min",
    title: "Review",
    vi: "Đếm số từ, kiểm tra thì – chia động từ – mạo từ – giới từ, soát xem đã trả lời hết yêu cầu đề chưa.",
    pct: 12,
    tone: "teal",
  },
];

const SAMPLE_PARAGRAPHS = [
  {
    label: "Identify concerns",
    text: "Mr. Long's concern about Minh's withdrawal, incomplete homework and loss of interest in football suggests possible emotional distress. These signs may suggest depression, but they do not confirm a diagnosis.",
  },
  {
    label: "Assess needs and safety",
    text: "Further assessment is needed to clarify his difficulties. I would first meet Minh privately and ask about his sleep, mood, energy and safety. Information should be collected from his teachers and parents to see when the changes began and whether they occur across settings.",
  },
  {
    label: "Support and collaborate",
    text: "Teachers could provide short, structured tasks and check in with him quietly each morning, while parents could support a consistent sleep routine. Through consultation, teachers and parents could agree on small goals, such as completing one assignment daily and rejoining one club activity.",
  },
  {
    label: "Monitor and adjust",
    text: "The team should monitor his attendance, mood and participation weekly and adjust the plan if there is no progress after three weeks.",
  },
];

const SAMPLE_WORDS = SAMPLE_PARAGRAPHS.reduce(
  (sum, p) => sum + p.text.trim().split(/\s+/).filter(Boolean).length,
  0,
);

export default function WritingGuide() {
  return (
    <div className="page guide-page">
      {/* HERO */}
      <section className="guide-hero guide-hero--coral">
        <div className="guide-hero__copy">
          <p className="kicker">Part IV · Case-based Writing</p>
          <h1 className="guide-hero__title">
            IV. Viết tình huống <em>/ Case-based Writing</em>
          </h1>
          <p className="guide-hero__lead">
            Viết một bài 100–150 từ bằng tiếng Anh dưới góc nhìn của một nhà tâm lý học đường, tập trung
            giải quyết đúng tình huống cụ thể thay vì học thuộc bài mẫu — phần chiếm 5.0/10 điểm trong 25
            phút.
          </p>
          <div className="guide-hero__chips">
            <span className="chip chip--coral">1 bài viết</span>
            <span className="chip chip--paper">100–150 từ</span>
            <span className="chip chip--paper">5.0 điểm</span>
            <span className="chip chip--paper">25 phút</span>
          </div>
        </div>
        <div className="guide-hero__badge guide-hero__badge--coral" aria-hidden="true">
          <span className="guide-hero__badge-num">5.0</span>
          <span className="guide-hero__badge-label">
            điểm · 50%
            <small>100–150 từ · 25 phút</small>
          </span>
        </div>
      </section>

      {/* TASK */}
      <section className="section section--tight">
        <div className="panel panel--source panel--source-coral">
          <div className="panel__source-head">
            <span className="panel__icon panel__icon--coral">
              <IconPen width={19} height={19} />
            </span>
            <div>
              <h2 className="panel__title">Đề bài &amp; yêu cầu chính</h2>
              <p className="panel__subtitle">Part IV — Case-based Writing (nguyên văn)</p>
            </div>
          </div>
          <p className="panel__en">
            Write 100–150 words in English from the perspective of a school psychologist. Address the
            specific situation rather than reproducing a memorised essay.
          </p>
          <p className="panel__vi">
            Viết 100–150 từ bằng tiếng Anh dưới góc nhìn của một nhà tâm lý học đường; giải quyết đúng tình
            huống cụ thể thay vì chép lại bài luận đã học thuộc.
          </p>
          <div className="task-ticks">
            <span>
              <IconCheck width={15} height={15} /> 100–150 words
            </span>
            <span>
              <IconCheck width={15} height={15} /> Perspective: school psychologist
            </span>
            <span>
              <IconCheck width={15} height={15} /> Address the specific situation
            </span>
            <span>
              <IconCheck width={15} height={15} /> No memorised essay
            </span>
          </div>
        </div>
      </section>

      {/* 4 COMPONENTS */}
      <section className="section section--tight">
        <div className="section__head">
          <div>
            <p className="kicker">Four components</p>
            <h2 className="section__title">
              4 thành phần bắt buộc <span className="section__title-vi">/ khung nội dung bài viết</span>
            </h2>
          </div>
          <span className="section__num" aria-hidden="true">
            04
          </span>
        </div>

        <div className="component-grid">
          {STEPS.map((s) => (
            <article key={s.n} className={`component-card component-card--${s.tone}`}>
              <div className="component-card__head">
                <span className="component-card__n">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.vi}</p>
                </div>
              </div>
              <p className="component-card__desc">{s.desc}</p>
              <p className="component-card__videsc">{s.viDesc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* USEFUL LANGUAGE + QUALITY */}
      <section className="section section--tight">
        <div className="two-col two-col--wide-left">
          <article className="panel">
            <header className="panel__head">
              <span className="panel__icon panel__icon--coral">
                <IconSpark width={19} height={19} />
              </span>
              <div>
                <h3 className="panel__title">Useful language · 7 mẫu câu</h3>
                <p className="panel__subtitle">Cụm từ từ đề cương kèm nghĩa tiếng Việt</p>
              </div>
            </header>
            <ol className="phrase-list phrase-list--compact">
              {USEFUL_LANGUAGE.map((u, i) => (
                <li key={u.phrase} className="phrase-item">
                  <span className="phrase-item__n">{String(i + 1).padStart(2, "0")}</span>
                  <div className="phrase-item__body">
                    <p className="phrase-item__phrase">
                      “{u.phrase}” <span>— {u.vi}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </article>

          <div className="stack">
            <article className="panel">
              <header className="panel__head">
                <span className="panel__icon panel__icon--teal">
                  <IconCheck width={19} height={19} />
                </span>
                <div>
                  <h3 className="panel__title">Writing quality</h3>
                  <p className="panel__subtitle">Tiêu chí chất lượng bài viết</p>
                </div>
              </header>
              <p className="panel__en panel__en--plain">
                Aim for relevant professional content, accurate terminology, clear organisation, logical
                connections and understandable grammar. Use cautious language when the evidence is
                incomplete. Practise paraphrasing course concepts in your own words rather than memorizing
                complete responses.
              </p>
              <ul className="quality-list">
                {QUALITY_ITEMS.map((q) => (
                  <li key={q.en}>
                    <span className="quality-list__check">
                      <IconCheck width={12} height={12} />
                    </span>
                    <div>
                      <strong>{q.en}</strong>
                      <p>{q.vi}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>

            <article className="panel">
              <header className="panel__head">
                <span className="panel__icon panel__icon--indigo">
                  <IconEye width={19} height={19} />
                </span>
                <div>
                  <h3 className="panel__title">Ngôn ngữ thận trọng &amp; ngữ pháp cần soát</h3>
                  <p className="panel__subtitle">Cautious language · Grammar review</p>
                </div>
              </header>
              <div className="cautious-box">
                <div className="cautious-box__col cautious-box__col--yes">
                  <span className="cautious-box__label">
                    <IconCheck width={13} height={13} /> Nên dùng
                  </span>
                  <p>may, might, could, appears to, suggests, is likely to, seems to, further assessment is needed…</p>
                </div>
                <div className="cautious-box__col cautious-box__col--no">
                  <span className="cautious-box__label">
                    <IconX width={13} height={13} /> Tránh dùng
                  </span>
                  <p>definitely, certainly, proves that, he is depressed, always, never, the only solution…</p>
                </div>
              </div>
              <div className="grammar-chips">
                {GRAMMAR_FOCUS.map((g) => (
                  <span key={g}>{g}</span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="section section--tight">
        <div className="section__head">
          <div>
            <p className="kicker">25-minute workflow</p>
            <h2 className="section__title">
              Quy trình 3 – 19 – 3 <span className="section__title-vi">/ Suggested workflow</span>
            </h2>
          </div>
          <span className="section__num" aria-hidden="true">
            <IconClock width={30} height={30} />
          </span>
        </div>

        <div className="plan-bar" aria-hidden="true">
          {PLAN_STEPS.map((p) => (
            <span key={p.title} className={`plan-bar__seg plan-bar__seg--${p.tone}`} style={{ width: `${p.pct}%` }}>
              {p.time}
            </span>
          ))}
        </div>
        <div className="plan-grid">
          {PLAN_STEPS.map((p, i) => (
            <article key={p.title} className={`plan-card plan-card--${p.tone}`}>
              <div className="plan-card__head">
                <span className="plan-card__num">{i + 1}</span>
                <span className="plan-card__time">{p.time}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.vi}</p>
            </article>
          ))}
        </div>
        <div className="callout callout--teal">
          <IconCheck width={17} height={17} />
          <p>
            <strong>Check that every instruction has been addressed.</strong> — Trước khi nộp, đối chiếu
            bài viết với 4 thành phần và đảm bảo bài nằm trong khoảng 100–150 từ.
          </p>
        </div>
      </section>

      {/* SAMPLE RESPONSE */}
      <section className="section section--tight">
        <div className="section__head">
          <div>
            <p className="kicker">Model answer</p>
            <h2 className="section__title">
              Bài mẫu tham khảo <span className="section__title-vi">/ {SAMPLE_WORDS} từ · đúng 100–150 từ</span>
            </h2>
          </div>
          <span className="section__num" aria-hidden="true">
            A+
          </span>
        </div>

        <div className="sample-wrap">
          <div className="sample-prompt">
            <span className="sample-prompt__tag">Tình huống mẫu</span>
            <p>
              <strong>Prompt:</strong> Mr. Long, a form teacher, says that Minh (Year 9) has become
              withdrawn, often leaves homework incomplete and has stopped playing football. He asks you,
              the school psychologist, what should be done. Write a response in 100–150 words.
            </p>
            <p className="sample-prompt__vi">
              <strong>Gợi ý:</strong> dấu hiệu thu mình, giảm chú ý/học tập và mất hứng thú — cần phản hồi
              thận trọng, không chẩn đoán, ưu tiên kiểm tra an toàn và phối hợp nhiều bên.
            </p>
          </div>

          <article className="sample-paper">
            <div className="sample-paper__head">
              <div>
                <span className="sample-paper__label">Model response</span>
                <h3>Response from the school psychologist</h3>
              </div>
              <span className="sample-paper__count">{SAMPLE_WORDS} words</span>
            </div>
            {SAMPLE_PARAGRAPHS.map((p, i) => (
              <div className="sample-paper__para" key={p.label}>
                <span className="sample-paper__para-tag">
                  P{i + 1} · {p.label}
                </span>
                <p>{p.text}</p>
              </div>
            ))}
            <div className="sample-paper__foot">
              <IconCheck width={15} height={15} />
              <span>
                Đủ 4 thành phần · ngôn ngữ thận trọng (may suggest, does not confirm, could, should) ·
                thuật ngữ chuẩn (emotional distress, further assessment, consultation, monitor, adjust).
              </span>
            </div>
          </article>
        </div>
      </section>

      <div className="guide-next">
        <div>
          <p className="kicker">Quay lại</p>
          <h3>Ôn từ vựng theo chủ đề để dùng chính xác trong bài viết</h3>
        </div>
        <Link to="/flashcards" className="btn btn--primary">
          Mở Flashcard <IconArrowRight width={17} height={17} />
        </Link>
      </div>
    </div>
  );
}
