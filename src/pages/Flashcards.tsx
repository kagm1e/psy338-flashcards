import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CHAPTERS, TOTAL_CARDS, getChapter } from "../data/chapters";
import { POS_LABEL, type Pos } from "../data/parse";
import { loadLastChapter, loadLearned, loadMarked } from "../lib/progress";
import { IconArrowRight, IconBook, IconSpark, IconStar } from "../components/Icons";

const POS_ORDER: Pos[] = ["n.", "v.", "adj.", "adv."];

function posSummary(entries: { pos: Pos }[]): Array<{ pos: Pos; count: number }> {
  return POS_ORDER.map((pos) => ({
    pos,
    count: entries.filter((e) => e.pos === pos).length,
  })).filter((x) => x.count > 0);
}

export default function Flashcards() {
  const [learned, setLearned] = useState<Set<string>>(new Set());
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [lastChapter, setLastChapter] = useState<number | null>(null);

  useEffect(() => {
    setLearned(loadLearned());
    setMarked(loadMarked());
    setLastChapter(loadLastChapter());
  }, []);

  const stats = useMemo(() => {
    const byChapter = CHAPTERS.map((ch) => {
      const total = ch.entries.length;
      const done = ch.entries.filter((e) => learned.has(e.id)).length;
      const starred = ch.entries.filter((e) => marked.has(e.id)).length;
      return {
        id: ch.id,
        total,
        done,
        starred,
        pct: total ? Math.round((done / total) * 100) : 0,
      };
    });
    const learnedTotal = byChapter.reduce((s, c) => s + c.done, 0);
    const starredTotal = byChapter.reduce((s, c) => s + c.starred, 0);
    const completedChapters = byChapter.filter((c) => c.total > 0 && c.done === c.total).length;
    return {
      byChapter,
      learnedTotal,
      starredTotal,
      completedChapters,
      overallPct: TOTAL_CARDS ? Math.round((learnedTotal / TOTAL_CARDS) * 100) : 0,
    };
  }, [learned, marked]);

  const last = lastChapter ? getChapter(lastChapter) : undefined;
  const continueTo = last ? `/flashcards/${last.id}` : "/flashcards/1";

  return (
    <div className="page picker">
      {/* ---------- PICKER HERO ---------- */}
      <section className="picker-hero">
        <div className="picker-hero__copy">
          <p className="kicker">Tab II · Flashcard</p>
          <h1 className="picker-hero__title">
            Học từ vựng theo <em>9 chương</em>
          </h1>
          <p className="picker-hero__lead">
            Mỗi chương là một bộ thẻ gồm từ tiếng Anh, từ loại, nghĩa tiếng Việt chuyên ngành tâm lý học,
            định nghĩa tiếng Anh, ví dụ ngữ cảnh kèm bản dịch và họ từ. Chọn chương để bắt đầu ôn tập.
          </p>

          <div className="picker-hero__actions">
            <Link to={continueTo} className="btn btn--primary btn--lg">
              <IconSpark width={18} height={18} />
              {last ? `Tiếp tục Chương ${last.id}` : "Bắt đầu Chương 1"}
              <IconArrowRight width={18} height={18} />
            </Link>
            <span className="picker-hero__hint">
              {last ? (
                <>
                  Đang học dở: <strong>{last.titleEn}</strong> · {last.entries.length} từ
                </>
              ) : (
                <>Chưa có tiến độ — bắt đầu từ nền tảng: Learning Disability</>
              )}
            </span>
          </div>

          <div className="pos-legend" aria-label="Ký hiệu từ loại">
            <span className="pos-legend__label">Từ loại:</span>
            {POS_ORDER.map((p) => (
              <span key={p} className={`pos-badge pos-badge--${p.replace(".", "")}`}>
                <b>{p}</b> {POS_LABEL[p].vi}
              </span>
            ))}
          </div>
        </div>

        <aside className="picker-hero__stats">
          <div
            className="progress-ring"
            style={{
              background: `conic-gradient(var(--primary) ${stats.overallPct * 3.6}deg, var(--ring-track) 0deg)`,
            }}
            role="img"
            aria-label={`Đã nhớ ${stats.learnedTotal} trên ${TOTAL_CARDS} từ`}
          >
            <div className="progress-ring__inner">
              <strong>{stats.overallPct}%</strong>
              <span>đã nhớ</span>
            </div>
          </div>
          <div className="picker-hero__stat-list">
            <div>
              <span className="picker-hero__stat-num">
                {stats.learnedTotal}
                <small>/{TOTAL_CARDS}</small>
              </span>
              <span className="picker-hero__stat-label">từ đã nhớ</span>
            </div>
            <div>
              <span className="picker-hero__stat-num">
                {stats.starredTotal}
                <small> ★</small>
              </span>
              <span className="picker-hero__stat-label">từ đánh dấu</span>
            </div>
            <div>
              <span className="picker-hero__stat-num">
                {stats.completedChapters}
                <small>/9</small>
              </span>
              <span className="picker-hero__stat-label">chương hoàn thành</span>
            </div>
          </div>
        </aside>
      </section>

      {/* ---------- CHAPTER CARDS ---------- */}
      <section className="section section--tight">
        <div className="picker-list-head">
          <h2 className="picker-list-head__title">
            Chọn chương <span>· {CHAPTERS.length} chủ đề</span>
          </h2>
          <p className="picker-list-head__note">
            Thứ tự chương giữ nguyên theo đề cương gốc (chủ đề 9 và 10 gộp thành Chương 9).
          </p>
        </div>

        <div className="chapter-grid">
          {CHAPTERS.map((ch, idx) => {
            const s = stats.byChapter[idx];
            const complete = s.total > 0 && s.done === s.total;
            const started = s.done > 0;
            return (
              <Link
                key={ch.id}
                to={`/flashcards/${ch.id}`}
                className={`chapter-card chapter-card--tone${(idx % 5) + 1} ${
                  complete ? "is-complete" : ""
                }`}
                aria-label={`Chương ${ch.id}: ${ch.titleEn} — ${ch.entries.length} từ`}
              >
                <div className="chapter-card__top">
                  <span className="chapter-card__num" aria-hidden="true">
                    {String(ch.id).padStart(2, "0")}
                  </span>
                  <div className="chapter-card__top-right">
                    <span className="chapter-card__label">Chương {ch.id}</span>
                    <span className="chapter-card__count">{ch.entries.length} từ</span>
                  </div>
                </div>

                <div className="chapter-card__titles">
                  <h3>{ch.titleEn}</h3>
                  <p>{ch.titleVi}</p>
                </div>

                <div className="chapter-card__pos">
                  {posSummary(ch.entries).map((x) => (
                    <span key={x.pos} className={`pos-badge pos-badge--${x.pos.replace(".", "")}`}>
                      <b>{x.pos}</b> {x.count}
                    </span>
                  ))}
                  {s.starred > 0 ? (
                    <span className="chapter-card__star">
                      <IconStar width={13} height={13} filled /> {s.starred}
                    </span>
                  ) : null}
                </div>

                <div className="chapter-card__focus">
                  <span className="chapter-card__focus-label">Revision focus</span>
                  <p>{ch.focusVi}</p>
                </div>

                <div className="chapter-card__progress">
                  <div className="chapter-card__progress-meta">
                    <span>
                      {complete ? (
                        <>
                          Đã hoàn thành chương <strong>{s.done}/{s.total}</strong>
                        </>
                      ) : started ? (
                        <>
                          Đã nhớ <strong>{s.done}/{s.total}</strong> từ
                        </>
                      ) : (
                        <>
                          Chưa học · <strong>{s.total}</strong> từ mới
                        </>
                      )}
                    </span>
                    <span className="chapter-card__pct">{s.pct}%</span>
                  </div>
                  <div className="progress-bar" aria-hidden="true">
                    <span style={{ width: `${s.pct}%` }} />
                  </div>
                </div>

                <div className="chapter-card__foot">
                  <span className="chapter-card__cta">
                    <IconBook width={16} height={16} />
                    {complete ? "Ôn lại chương" : started ? "Học tiếp" : "Bắt đầu học"}
                  </span>
                  <span className="chapter-card__arrow" aria-hidden="true">
                    <IconArrowRight width={17} height={17} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
