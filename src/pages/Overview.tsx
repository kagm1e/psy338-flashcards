import { Link } from "react-router-dom";
import { TOTAL_CARDS } from "../data/chapters";
import {
  IconArrowRight,
  IconBook,
  IconClock,
  IconEye,
  IconSpark,
} from "../components/Icons";

const EXAM_ROWS = [
  {
    no: "I",
    name: "Professional Vocabulary",
    vi: "Từ vựng chuyên ngành",
    format: "10 multiple-choice questions",
    points: "2.0",
    time: "10 min",
    tone: "indigo",
  },
  {
    no: "II",
    name: "Reading Comprehension",
    vi: "Đọc hiểu",
    format: "10 questions; multiple choice and/or True/False/Not Given",
    points: "3.0",
    time: "20 min",
    tone: "teal",
  },
  {
    no: "III",
    name: "Case-based Writing",
    vi: "Viết tình huống",
    format: "One response in English (100–150 words)",
    points: "5.0",
    time: "25 min",
    tone: "coral",
  },
  {
    no: "IV",
    name: "Review",
    vi: "Rà soát",
    format: "Check answers and writing",
    points: "—",
    time: "5 min",
    tone: "gold",
  },
];

const PRIORITIES = [
  { en: "Explain key terms in English", vi: "Giải thích thuật ngữ trọng tâm bằng tiếng Anh." },
  {
    en: "Distinguish related concepts",
    vi: "Phân biệt các khái niệm dễ nhầm: reliability – validity, prevention – intervention…",
  },
  {
    en: "Identify evidence in a passage",
    vi: "Tìm bằng chứng trong bài đọc, không dựa vào kiến thức bên ngoài.",
  },
  {
    en: "Interpret student needs cautiously",
    vi: "Diễn giải nhu cầu học sinh thận trọng, tránh chẩn đoán sớm.",
  },
  {
    en: "Propose feasible assessment, support and follow-up strategies",
    vi: "Đề xuất chiến lược đánh giá, hỗ trợ và theo dõi khả thi.",
  },
];

const METHOD_STEPS = [
  { n: "01", title: "Short definition", vi: "Một định nghĩa ngắn gọn bằng tiếng Anh." },
  {
    n: "02",
    title: "Typical signs / professional procedures",
    vi: "Dấu hiệu điển hình hoặc quy trình chuyên môn liên quan.",
  },
  {
    n: "03",
    title: "Two practical examples",
    vi: "Hai ví dụ thực tế minh hoạ khái niệm.",
  },
];

export default function Overview() {
  return (
    <div className="page overview">
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero__glow hero__glow--a" aria-hidden="true" />
        <div className="hero__glow hero__glow--b" aria-hidden="true" />

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Hanoi National University of Education · School of Educational Sciences
            </p>

            <div className="hero__badges">
              <span className="chip chip--indigo">Final Examination</span>
              <span className="chip chip--paper">Revision Guide</span>
              <span className="chip chip--paper">Course code: PSYC 338</span>
            </div>

            <h1 className="hero__title">
              English in
              <br />
              <em>Professional Practice</em>
            </h1>

            <p className="hero__lead">
              Đề cương ôn tập cuối kỳ môn Tiếng Anh chuyên ngành Tâm lý học giáo dục: 10 chủ đề được biên
              soạn thành <strong>9 chương flashcard</strong> với <strong>{TOTAL_CARDS} từ vựng</strong>{" "}
              chuyên ngành, kèm hướng dẫn tinh gọn cho phần Đọc hiểu và Viết tình huống.
            </p>

            <p className="hero__byline">
              Lecturer: <strong>Nguyen Huu Hanh</strong>
              <span aria-hidden="true">·</span>
              Student study material
              <span aria-hidden="true">·</span>
              Hanoi · 2026
            </p>

            <div className="hero__actions">
              <Link to="/flashcards" className="btn btn--primary btn--lg">
                <IconSpark width={18} height={18} />
                Học Flashcard ngay
                <IconArrowRight width={18} height={18} />
              </Link>
              <Link to="/doc-hieu" className="btn btn--ghost">
                Đọc hiểu
              </Link>
              <Link to="/viet-tinh-huong" className="btn btn--ghost">
                Viết tình huống
              </Link>
            </div>
          </div>

          <aside className="hero__card" aria-label="Cấu trúc điểm kỳ thi">
            <div className="hero__card-top">
              <span className="hero__card-tag">Exam at a glance</span>
              <span className="hero__card-year">60 min</span>
            </div>
            <div className="hero__card-score">
              <span className="hero__card-score-num">10.0</span>
              <span className="hero__card-score-label">
                điểm tối đa
                <small>21 câu hỏi · 60 phút</small>
              </span>
            </div>

            <ul className="hero__card-list">
              <li>
                <span className="dot dot--indigo" />
                <div>
                  <strong>Vocabulary</strong>
                  <small>10 MCQ · 2.0 điểm · 10 phút</small>
                </div>
                <span className="hero__card-pct">20%</span>
              </li>
              <li>
                <span className="dot dot--teal" />
                <div>
                  <strong>Reading Comprehension</strong>
                  <small>10 câu · 3.0 điểm · 20 phút</small>
                </div>
                <span className="hero__card-pct">30%</span>
              </li>
              <li>
                <span className="dot dot--coral" />
                <div>
                  <strong>Case-based Writing</strong>
                  <small>100–150 từ · 5.0 điểm · 25 phút</small>
                </div>
                <span className="hero__card-pct">50%</span>
              </li>
            </ul>

            <div className="hero__card-bar" aria-hidden="true">
              <span style={{ width: "20%" }} className="bar-indigo" />
              <span style={{ width: "30%" }} className="bar-teal" />
              <span style={{ width: "50%" }} className="bar-coral" />
            </div>

            <div className="hero__card-foot">
              <IconClock width={15} height={15} />
              <span>
                + 5 phút <strong>Review</strong> cuối giờ
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------- TAGLINE ---------- */}
      <section className="tagline-wrap" aria-label="Khẩu hiệu">
        <p className="tagline">CHIP BEO LA BEO NHAT THE GIOI</p>
      </section>

      {/* ---------- PART I ---------- */}
      <section className="section" id="tong-quan">
        <div className="section__head">
          <div>
            <p className="kicker">Part I · Examination Overview</p>
            <h2 className="section__title">
              I. Tổng quan kỳ thi <span className="section__title-vi">/ cấu trúc &amp; cách ôn</span>
            </h2>
          </div>
          <span className="section__num" aria-hidden="true">
            01
          </span>
        </div>

        <div className="panel panel--note">
          <div className="panel__mark" aria-hidden="true">
            “
          </div>
          <div>
            <p className="panel__en">
              This guide covers all ten course topics. The expanded vocabulary bank includes enrichment
              terms for broader professional language development; it is not a prediction of examination
              content. Review all original lecture slides and group materials.
            </p>
            <p className="panel__vi">
              Đề cương bao quát toàn bộ 10 chủ đề. Ngân hàng từ vựng mở rộng chỉ nhằm phát triển vốn ngôn
              ngữ chuyên ngành, <strong>không phải</strong> dự đoán nội dung đề thi — hãy ôn lại cả slide
              bài giảng gốc và tài liệu nhóm.
            </p>
          </div>
        </div>

        <div className="exam-table-wrap">
          <table className="exam-table">
            <thead>
              <tr>
                <th>Section</th>
                <th>Format</th>
                <th className="num">Points</th>
                <th className="num">Time*</th>
              </tr>
            </thead>
            <tbody>
              {EXAM_ROWS.map((row) => (
                <tr key={row.no}>
                  <td data-label="Section">
                    <span className={`exam-table__no exam-table__no--${row.tone}`}>{row.no}</span>
                    <span className="exam-table__name">
                      <strong>{row.name}</strong>
                      <small>{row.vi}</small>
                    </span>
                  </td>
                  <td data-label="Format">
                    <span className="exam-table__format">{row.format}</span>
                  </td>
                  <td data-label="Points" className="num exam-table__pts">
                    {row.points}
                  </td>
                  <td data-label="Time*" className="num exam-table__time">
                    {row.time}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td data-label="Section">
                  <span className="exam-table__no exam-table__no--total">Σ</span>
                  <span className="exam-table__name">
                    <strong>Total</strong>
                    <small>Tổng cộng</small>
                  </span>
                </td>
                <td data-label="Format">
                  <span className="exam-table__format">21 questions</span>
                </td>
                <td data-label="Points" className="num exam-table__pts">
                  10.0
                </td>
                <td data-label="Time*" className="num exam-table__time">
                  60 min
                </td>
              </tr>
            </tfoot>
          </table>
          <p className="exam-table__foot">
            *Suggested time allocation. Follow the instructions on the actual examination paper.
            <span> — Phân bổ thời gian chỉ mang tính gợi ý; hãy làm theo hướng dẫn trên đề thi thực tế.</span>
          </p>
        </div>

        <div className="two-col">
          <article className="panel">
            <header className="panel__head">
              <span className="panel__icon panel__icon--indigo">
                <IconEye width={19} height={19} />
              </span>
              <div>
                <h3 className="panel__title">Learning priorities</h3>
                <p className="panel__subtitle">Ưu tiên ôn tập</p>
              </div>
            </header>
            <p className="panel__en panel__en--plain">
              Explain key terms in English; distinguish related concepts; identify evidence in a passage;
              interpret student needs cautiously; propose feasible assessment, support and follow-up
              strategies.
            </p>
            <ol className="priority-list">
              {PRIORITIES.map((p, i) => (
                <li key={p.en}>
                  <span className="priority-list__num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{p.en}</strong>
                    <p>{p.vi}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>

          <article className="panel">
            <header className="panel__head">
              <span className="panel__icon panel__icon--coral">
                <IconBook width={19} height={19} />
              </span>
              <div>
                <h3 className="panel__title">Study method</h3>
                <p className="panel__subtitle">Phương pháp học</p>
              </div>
            </header>
            <p className="panel__en panel__en--plain">
              For each topic, prepare a short definition, typical signs or professional procedures, and two
              practical examples. Practise using the terms in complete sentences rather than memorising
              translations alone.
            </p>
            <div className="method-steps">
              {METHOD_STEPS.map((s) => (
                <div className="method-step" key={s.n}>
                  <span className="method-step__n">{s.n}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.vi}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="callout callout--teal">
              <IconSpark width={17} height={17} />
              <p>
                <strong>Mẹo:</strong> đọc từ tiếng Anh → tự giải thích → lật thẻ đối chiếu định nghĩa, ví
                dụ và họ từ. Đặt câu hoàn chỉnh với từng từ thay vì chỉ nhớ bản dịch.
              </p>
            </div>
          </article>
        </div>

        <div className="overview-end">
          <p>
            Đã nắm cấu trúc đề? Bắt đầu ôn <strong>{TOTAL_CARDS} từ</strong> theo 9 chương.
          </p>
          <Link to="/flashcards" className="btn btn--primary">
            Mở Flashcard <IconArrowRight width={17} height={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
