import { Link } from "react-router-dom";
import {
  IconArrowRight,
  IconBook,
  IconCheck,
  IconClock,
  IconEye,
  IconSearch,
  IconSpark,
  IconX,
} from "../components/Icons";

const MCQ_STEPS = [
  { n: "1", title: "Đọc câu hỏi trước", vi: "Gạch chân từ khoá và xác định dạng câu hỏi (main idea, detail, vocabulary, inference)." },
  { n: "2", title: "Skim toàn bài", vi: "Đọc nhanh tiêu đề, câu đầu/cuối đoạn để nắm chủ đề và bố cục." },
  { n: "3", title: "Scan định vị", vi: "Quét từ khoá hoặc từ đồng nghĩa để tìm đúng đoạn chứa thông tin." },
  { n: "4", title: "Tự trả lời trước", vi: "Đọc kỹ câu chứa bằng chứng và tự dự đoán đáp án trước khi xem phương án." },
  { n: "5", title: "Loại & chốt bằng bằng chứng", vi: "Loại phương án trái bài hoặc không được bài ủng hộ; chọn phương án khớp câu văn trong bài." },
];

const TFNG = [
  {
    label: "TRUE",
    vi: "Đúng",
    rule: "The passage supports the statement.",
    ruleVi: "Bài đọc ủng hộ / khẳng định trực tiếp nhận định (kể cả khi diễn đạt lại bằng từ đồng nghĩa).",
    tone: "true",
    Icon: IconCheck,
  },
  {
    label: "FALSE",
    vi: "Sai",
    rule: "The passage contradicts it.",
    ruleVi: "Bài đọc nói điều ngược lại hoặc đưa thông tin mâu thuẫn trực tiếp với nhận định.",
    tone: "false",
    Icon: IconX,
  },
  {
    label: "NOT GIVEN",
    vi: "Không có thông tin",
    rule: "There is insufficient information to decide.",
    ruleVi: "Bài đọc không đủ dữ kiện để khẳng định hay phủ định; không dùng kiến thức bên ngoài để lấp khoảng trống.",
    tone: "ng",
    Icon: IconSearch,
  },
];

const TIMELINE = [
  {
    time: "2 phút",
    title: "Skim",
    vi: "Đọc lướt tiêu đề, câu mở đầu – kết đoạn, nắm chủ đề và bố cục toàn bài.",
    pct: 10,
    tone: "indigo",
  },
  {
    time: "12 phút",
    title: "Trả lời câu chắc chắn",
    vi: "Làm các câu MCQ định vị được thông tin ngay; đánh dấu câu khó để quay lại sau.",
    pct: 60,
    tone: "teal",
  },
  {
    time: "4 phút",
    title: "Xử lý câu khó & TFNG",
    vi: "Dành thời gian cho câu suy luận và True/False/Not Given; đối chiếu từng vế của nhận định với bài.",
    pct: 20,
    tone: "gold",
  },
  {
    time: "2 phút",
    title: "Rà soát",
    vi: "Kiểm tra lại đáp án, đảm bảo mỗi đáp án có một câu bằng chứng trong bài và không bỏ trống câu nào.",
    pct: 10,
    tone: "coral",
  },
];

export default function ReadingGuide() {
  return (
    <div className="page guide-page">
      {/* HERO */}
      <section className="guide-hero guide-hero--teal">
        <div className="guide-hero__copy">
          <p className="kicker">Part III · Reading Comprehension</p>
          <h1 className="guide-hero__title">
            III. Đọc hiểu <em>/ Reading Comprehension</em>
          </h1>
          <p className="guide-hero__lead">
            10 câu hỏi trắc nghiệm và/hoặc True/False/Not Given, 3.0 điểm trong 20 phút. Mục tiêu là đọc
            có bằng chứng: mỗi đáp án đều phải neo vào một câu văn cụ thể trong bài.
          </p>
          <div className="guide-hero__chips">
            <span className="chip chip--teal">10 câu hỏi</span>
            <span className="chip chip--paper">3.0 điểm</span>
            <span className="chip chip--paper">20 phút</span>
            <span className="chip chip--paper">MCQ &amp; True/False/Not Given</span>
          </div>
        </div>
        <div className="guide-hero__badge" aria-hidden="true">
          <span className="guide-hero__badge-num">3.0</span>
          <span className="guide-hero__badge-label">
            điểm
            <small>20 phút · 10 câu</small>
          </span>
        </div>
      </section>

      {/* SOURCE TEXT */}
      <section className="section section--tight">
        <div className="panel panel--source">
          <div className="panel__source-head">
            <span className="panel__icon panel__icon--teal">
              <IconBook width={19} height={19} />
            </span>
            <div>
              <h2 className="panel__title">Yêu cầu từ đề cương gốc</h2>
              <p className="panel__subtitle">Part III — Reading Comprehension (nguyên văn)</p>
            </div>
          </div>
          <p className="panel__en">
            Practise identifying main ideas, locating specific information, interpreting vocabulary in
            context, making evidence-based inferences and distinguishing facts from assumptions. Review
            skimming, scanning, reference words, connectors, comparison, cause and effect, and
            problem–solution structures. For multiple-choice questions, eliminate options that contradict
            the passage or introduce unsupported claims. Use textual evidence rather than general
            knowledge.
          </p>
          <div className="tfng-source">
            <h3 className="tfng-source__title">True / False / Not Given</h3>
            <ul>
              <li>
                <strong>TRUE:</strong> the passage supports the statement.
                <span>Bài đọc ủng hộ nhận định.</span>
              </li>
              <li>
                <strong>FALSE:</strong> the passage contradicts it.
                <span>Bài đọc mâu thuẫn / phủ định nhận định.</span>
              </li>
              <li>
                <strong>NOT GIVEN:</strong> there is insufficient information to decide.
                <span>Không đủ thông tin để kết luận.</span>
              </li>
            </ul>
            <p className="tfng-source__note">
              Do not use outside knowledge to fill gaps. — Không dùng kiến thức bên ngoài để lấp đầy
              khoảng trống thông tin.
            </p>
          </div>
        </div>
      </section>

      {/* STRATEGIES */}
      <section className="section section--tight">
        <div className="two-col two-col--wide-left">
          {/* MCQ */}
          <article className="panel">
            <header className="panel__head">
              <span className="panel__icon panel__icon--indigo">
                <IconEye width={19} height={19} />
              </span>
              <div>
                <h3 className="panel__title">Chiến lược Multiple Choice</h3>
                <p className="panel__subtitle">5 bước làm câu trắc nghiệm có bằng chứng</p>
              </div>
            </header>
            <ol className="mcq-steps">
              {MCQ_STEPS.map((s) => (
                <li key={s.n}>
                  <span className="mcq-steps__n">{s.n}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.vi}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="callout callout--coral">
              <IconSpark width={17} height={17} />
              <p>
                <strong>Nguyên tắc vàng:</strong> loại phương án trái với bài đọc hoặc đưa ra khẳng định
                không được bài ủng hộ — <em>eliminate options that contradict the passage or introduce
                unsupported claims</em> — và luôn dùng bằng chứng trong bài thay vì kiến thức chung.
              </p>
            </div>
          </article>

          {/* TFNG */}
          <article className="panel">
            <header className="panel__head">
              <span className="panel__icon panel__icon--gold">
                <IconSearch width={19} height={19} />
              </span>
              <div>
                <h3 className="panel__title">True / False / Not Given</h3>
                <p className="panel__subtitle">Phân biệt ba loại đáp án</p>
              </div>
            </header>

            <div className="tfng-cards">
              {TFNG.map((t) => (
                <div key={t.label} className={`tfng-card tfng-card--${t.tone}`}>
                  <div className="tfng-card__head">
                    <span className="tfng-card__icon">
                      <t.Icon width={17} height={17} />
                    </span>
                    <div>
                      <strong>{t.label}</strong>
                      <small>{t.vi}</small>
                    </div>
                  </div>
                  <p className="tfng-card__rule">{t.rule}</p>
                  <p className="tfng-card__vi">{t.ruleVi}</p>
                </div>
              ))}
            </div>

            <div className="callout callout--amber">
              <IconSpark width={17} height={17} />
              <div>
                <p>
                  <strong>Kiểm tra nhanh:</strong> gạch chân từ khoá và từ phủ định/tuyệt đối → tìm đúng
                  đoạn liên quan → hỏi:
                </p>
                <ol className="mini-steps">
                  <li>Bài nói <em>đúng như vậy</em>? → <strong>TRUE</strong></li>
                  <li>Bài nói <em>ngược lại</em>? → <strong>FALSE</strong></li>
                  <li>Bài <em>không đề cập</em> / thiếu dữ kiện? → <strong>NOT GIVEN</strong></li>
                </ol>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 20-MINUTE WORKFLOW */}
      <section className="section section--tight">
        <div className="section__head">
          <div>
            <p className="kicker">20-minute workflow</p>
            <h2 className="section__title">
              Quy trình 20 phút trong phòng thi <span className="section__title-vi">/ gợi ý phân bổ</span>
            </h2>
          </div>
          <span className="section__num" aria-hidden="true">
            <IconClock width={30} height={30} />
          </span>
        </div>

        <div className="timeline">
          <div className="timeline__bar" aria-hidden="true">
            {TIMELINE.map((t) => (
              <span key={t.title} className={`timeline__seg timeline__seg--${t.tone}`} style={{ width: `${t.pct}%` }} />
            ))}
          </div>
          <div className="timeline__items">
            {TIMELINE.map((t, i) => (
              <article key={t.title} className={`timeline__item timeline__item--${t.tone}`}>
                <div className="timeline__item-top">
                  <span className="timeline__num">{i + 1}</span>
                  <span className="timeline__time">{t.time}</span>
                </div>
                <h3>{t.title}</h3>
                <p>{t.vi}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="guide-next">
        <div>
          <p className="kicker">Tiếp theo</p>
          <h3>Chuyển sang phần chiếm 50% số điểm: Viết tình huống</h3>
        </div>
        <Link to="/viet-tinh-huong" className="btn btn--primary">
          IV. Viết tình huống <IconArrowRight width={17} height={17} />
        </Link>
      </div>
    </div>
  );
}
