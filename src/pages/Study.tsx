import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CHAPTERS, getChapter, type Chapter } from "../data/chapters";
import { POS_LABEL, type VocabEntry } from "../data/parse";
import {
  loadLearned,
  loadMarked,
  loadPosition,
  saveLastChapter,
  saveLearned,
  saveMarked,
  savePosition,
} from "../lib/progress";
import { speakWord } from "../lib/speech";
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconList,
  IconRotate,
  IconSearch,
  IconShuffle,
  IconSpark,
  IconStar,
  IconVolume,
  IconX,
} from "../components/Icons";

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function posClass(pos: string): string {
  return `pos-badge--${pos.replace(".", "")}`;
}

export default function Study() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const id = Number(chapterId);
  const chapter = Number.isInteger(id) ? getChapter(id) : undefined;

  if (!chapter) {
    return (
      <div className="page">
        <div className="empty-panel">
          <span className="empty-panel__icon">
            <IconSearch width={26} height={26} />
          </span>
          <h1>Không tìm thấy chương này</h1>
          <p>
            Chương “{chapterId}” không tồn tại. Bộ thẻ hiện có {CHAPTERS.length} chương, từ Chương 1 đến
            Chương 9.
          </p>
          <Link to="/flashcards" className="btn btn--primary">
            <IconArrowLeft width={17} height={17} /> Về danh sách chương
          </Link>
        </div>
      </div>
    );
  }

  return <StudySession key={chapter.id} chapter={chapter} />;
}

function StudySession({ chapter }: { chapter: Chapter }) {
  const entries = chapter.entries;
  const byId = useMemo(() => new Map(entries.map((e) => [e.id, e])), [entries]);

  const [learned, setLearned] = useState<Set<string>>(() => loadLearned());
  const [marked, setMarked] = useState<Set<string>>(() => loadMarked());
  const [cursor, setCursor] = useState<string | null>(() => {
    const saved = loadPosition(chapter.id);
    return saved && entries.some((e) => e.id === saved) ? saved : entries[0]?.id ?? null;
  });
  const [flipped, setFlipped] = useState(false);
  const [order, setOrder] = useState<string[] | null>(null);
  const [hideLearned, setHideLearned] = useState(false);
  const [onlyMarked, setOnlyMarked] = useState(false);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  const buildDeck = useCallback(
    (
      nextOrder: string[] | null,
      nextLearned: Set<string>,
      nextMarked: Set<string>,
      nextHideLearned: boolean,
      nextOnlyMarked: boolean,
    ): VocabEntry[] => {
      const base = nextOrder
        ? nextOrder.map((entryId) => byId.get(entryId)).filter((e): e is VocabEntry => Boolean(e))
        : entries;
      return base.filter(
        (e) =>
          (!nextHideLearned || !nextLearned.has(e.id)) &&
          (!nextOnlyMarked || nextMarked.has(e.id)),
      );
    },
    [byId, entries],
  );

  const deck = useMemo(
    () => buildDeck(order, learned, marked, hideLearned, onlyMarked),
    [buildDeck, order, learned, marked, hideLearned, onlyMarked],
  );

  const rawIndex = deck.findIndex((e) => e.id === cursor);
  const index = rawIndex >= 0 ? rawIndex : 0;
  const card = deck[index] ?? null;

  // Lưu chương đang học khi mở trang.
  useEffect(() => {
    saveLastChapter(chapter.id);
  }, [chapter.id]);

  // Lưu vị trí thẻ hiện tại.
  useEffect(() => {
    if (card) savePosition(chapter.id, card.id);
  }, [card, chapter.id]);

  // Nếu bộ lọc làm thẻ hiện tại biến mất, nhảy về thẻ đầu tiên còn lại.
  useEffect(() => {
    if (deck.length === 0) return;
    if (!cursor || !deck.some((e) => e.id === cursor)) {
      setCursor(deck[0].id);
      setFlipped(false);
    }
  }, [deck, cursor]);

  // Tự ẩn toast.
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(""), 1700);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Cuộn danh sách bên phải theo thẻ hiện tại.
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    const active = container.querySelector<HTMLElement>(".word-item.is-current");
    if (!active) return;
    const top = active.offsetTop;
    const bottom = top + active.offsetHeight;
    if (top < container.scrollTop) container.scrollTop = Math.max(0, top - 8);
    else if (bottom > container.scrollTop + container.clientHeight) {
      container.scrollTop = bottom - container.clientHeight + 8;
    }
  }, [card?.id, sidebarOpen]);

  const chapterLearned = entries.filter((e) => learned.has(e.id)).length;
  const chapterStarred = entries.filter((e) => marked.has(e.id)).length;
  const allLearned = entries.length > 0 && chapterLearned === entries.length;
  const isLearned = card ? learned.has(card.id) : false;
  const isMarked = card ? marked.has(card.id) : false;
  const deckPct = deck.length ? ((index + 1) / deck.length) * 100 : 0;

  const toggleFlip = useCallback(() => {
    if (card) setFlipped((f) => !f);
  }, [card]);

  const goNext = useCallback(() => {
    if (!deck.length) return;
    setFlipped(false);
    setCursor(deck[(index + 1) % deck.length].id);
  }, [deck, index]);

  const goPrev = useCallback(() => {
    if (!deck.length) return;
    setFlipped(false);
    setCursor(deck[(index - 1 + deck.length) % deck.length].id);
  }, [deck, index]);

  const rate = useCallback(
    (remembered: boolean) => {
      if (!card) return;
      const nextLearned = new Set(learned);
      if (remembered) nextLearned.add(card.id);
      else nextLearned.delete(card.id);
      if (remembered !== learned.has(card.id)) {
        setLearned(nextLearned);
        saveLearned(nextLearned);
      }

      const newDeck = buildDeck(order, nextLearned, marked, hideLearned, onlyMarked);
      if (newDeck.length === 0) {
        setCursor(null);
      } else {
        const posInNew = newDeck.findIndex((e) => e.id === card.id);
        if (posInNew >= 0) {
          setCursor(newDeck[(posInNew + 1) % newDeck.length].id);
        } else {
          setCursor(newDeck[Math.min(index, newDeck.length - 1)].id);
        }
      }
      setFlipped(false);
      setToast(
        remembered
          ? "Đã nhớ ✓ · tiến độ đã được lưu"
          : "Chưa nhớ · thẻ sẽ quay lại vòng sau",
      );
    },
    [card, learned, marked, hideLearned, onlyMarked, order, buildDeck, index],
  );

  const toggleMarked = useCallback(() => {
    if (!card) return;
    const nextMarked = new Set(marked);
    const willMark = !nextMarked.has(card.id);
    if (willMark) nextMarked.add(card.id);
    else nextMarked.delete(card.id);
    setMarked(nextMarked);
    saveMarked(nextMarked);
    setToast(willMark ? "Đã đánh dấu ★ thẻ này" : "Đã bỏ đánh dấu ★");
  }, [card, marked]);

  const handleSpeak = useCallback(() => {
    if (!card) return;
    const ok = speakWord(card.word);
    if (!ok) setToast("Trình duyệt không hỗ trợ phát âm thanh.");
  }, [card]);

  const doShuffle = () => {
    const nextOrder = shuffle(entries.map((e) => e.id));
    setOrder(nextOrder);
    setFlipped(false);
    const nextDeck = buildDeck(nextOrder, learned, marked, hideLearned, onlyMarked);
    setCursor(nextDeck[0]?.id ?? null);
    setToast("Đã xáo trộn thứ tự thẻ");
  };

  const restoreOrder = () => {
    setOrder(null);
    setFlipped(false);
    const nextDeck = buildDeck(null, learned, marked, hideLearned, onlyMarked);
    setCursor(nextDeck[0]?.id ?? null);
    setToast("Đã trở về thứ tự gốc của chương");
  };

  const jumpTo = (entry: VocabEntry) => {
    setCursor(entry.id);
    setFlipped(false);
    setSidebarOpen(false);
  };

  const resetChapterProgress = () => {
    const ok = window.confirm(
      `Xoá toàn bộ đánh dấu “đã nhớ” và “đánh dấu sao” của Chương ${chapter.id} — ${chapter.titleEn}?`,
    );
    if (!ok) return;
    const nextLearned = new Set(learned);
    const nextMarked = new Set(marked);
    entries.forEach((e) => {
      nextLearned.delete(e.id);
      nextMarked.delete(e.id);
    });
    setLearned(nextLearned);
    saveLearned(nextLearned);
    setMarked(nextMarked);
    saveMarked(nextMarked);
    setOrder(null);
    setHideLearned(false);
    setOnlyMarked(false);
    setFlipped(false);
    if (!cursor || !byId.has(cursor)) setCursor(entries[0]?.id ?? null);
    setToast("Đã xoá tiến độ của chương này");
  };

  // Phím tắt bàn phím.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Escape") {
        setSidebarOpen(false);
        return;
      }
      if (tag === "BUTTON" && (e.key === " " || e.key === "Enter")) return;
      if (e.key === " " || e.key === "Spacebar") {
        if (target?.closest?.(".flashcard")) return; // thẻ tự xử lý
        e.preventDefault();
        toggleFlip();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "1") {
        rate(false);
      } else if (e.key === "2") {
        rate(true);
      } else if (e.key === "s" || e.key === "S") {
        toggleMarked();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleFlip, goNext, goPrev, rate, toggleMarked]);

  const q = search.trim().toLowerCase();
  const visibleWords = q
    ? deck.filter(
        (e) =>
          e.word.toLowerCase().includes(q) ||
          e.vi.toLowerCase().includes(q) ||
          e.def.toLowerCase().includes(q),
      )
    : deck;

  const familyParts = card
    ? card.family
        .split("·")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const nextChapter = CHAPTERS.find((c) => c.id === chapter.id + 1);

  let emptyState: React.ReactNode = null;
  if (!card) {
    if (allLearned && hideLearned) {
      emptyState = (
        <div className="empty-panel empty-panel--done">
          <span className="empty-panel__icon">
            <IconSpark width={28} height={28} />
          </span>
          <p className="kicker">Chapter complete</p>
          <h2>Tuyệt vời! Bạn đã nhớ toàn bộ {entries.length} từ của Chương {chapter.id}.</h2>
          <p>
            {chapterStarred > 0
              ? `Còn ${chapterStarred} từ đang đánh dấu ★ để ôn lại. `
              : "Hãy ôn lại các từ đánh dấu hoặc chuyển sang chương tiếp theo để giữ nhịp học. "}
            Bạn có thể tắt bộ lọc để xem lại toàn bộ thẻ bất cứ lúc nào.
          </p>
          <div className="empty-panel__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setHideLearned(false);
                setFlipped(false);
              }}
            >
              <IconRotate width={17} height={17} /> Ôn lại tất cả {entries.length} từ
            </button>
            {chapterStarred > 0 ? (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setHideLearned(false);
                  setOrder(null);
                  setOnlyMarked(true);
                  setFlipped(false);
                }}
              >
                <IconStar width={16} height={16} filled /> Ôn từ đánh dấu ({chapterStarred})
              </button>
            ) : null}
            {nextChapter ? (
              <Link to={`/flashcards/${nextChapter.id}`} className="btn btn--ghost">
                Chương tiếp theo: {nextChapter.titleEn} <IconArrowRight width={16} height={16} />
              </Link>
            ) : (
              <Link to="/doc-hieu" className="btn btn--ghost">
                Ôn tiếp phần Đọc hiểu <IconArrowRight width={16} height={16} />
              </Link>
            )}
          </div>
        </div>
      );
    } else {
      emptyState = (
        <div className="empty-panel">
          <span className="empty-panel__icon">
            <IconSearch width={26} height={26} />
          </span>
          <h2>Không còn thẻ nào trong bộ lọc hiện tại</h2>
          <p>
            {hideLearned && onlyMarked
              ? "Bộ lọc đang bật đồng thời “Ẩn từ đã nhớ” và “Chỉ từ đánh dấu ★”. Hãy tắt một trong hai để xem thêm thẻ."
              : onlyMarked
                ? "Chương này chưa có từ nào được đánh dấu ★, hoặc bộ lọc đang bật “Chỉ từ đánh dấu ★”."
                : "Các thẻ còn lại đã bị ẩn bởi bộ lọc hiện tại. Hãy tắt bộ lọc để tiếp tục ôn tập."}
          </p>
          <div className="empty-panel__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setHideLearned(false);
                setOnlyMarked(false);
                setFlipped(false);
              }}
            >
              <IconRotate width={17} height={17} /> Tắt bộ lọc &amp; xem tất cả
            </button>
            <Link to="/flashcards" className="btn btn--ghost">
              Chọn chương khác
            </Link>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="study">
      {/* ---------- STUDY HEADER ---------- */}
      <div className="study__header">
        <div className="study__header-top">
          <Link to="/flashcards" className="back-link">
            <IconArrowLeft width={17} height={17} />
            Chọn chương khác
          </Link>
          <div className="study__header-pills">
            <span className="study-pill study-pill--indigo">
              <IconCheck width={14} height={14} /> Đã nhớ {chapterLearned}/{entries.length}
            </span>
            <span className="study-pill study-pill--star">
              <IconStar width={14} height={14} filled={chapterStarred > 0} /> Đánh dấu {chapterStarred}
            </span>
          </div>
        </div>

        <div className="study__title-row">
          <span className="chapter-pill">Chương {chapter.id}</span>
          <h1 className="study__title">
            {chapter.titleEn} <span>/ {chapter.titleVi}</span>
          </h1>
        </div>
        <p className="study__focus">
          <strong>Revision focus:</strong> {chapter.focusVi}
        </p>

        <div className="study__progress">
          <div className="study__progress-meta">
            <span>
              Thẻ <strong>{deck.length ? index + 1 : 0}</strong>/{deck.length}
              <span className="study__progress-sep">·</span>
              {deck.length !== entries.length
                ? `${deck.length}/${entries.length} thẻ sau bộ lọc`
                : "toàn bộ thẻ của chương"}
            </span>
            <span>{Math.round(deckPct)}%</span>
          </div>
          <div className="progress-bar progress-bar--study" aria-hidden="true">
            <span style={{ width: `${deckPct}%` }} />
          </div>
        </div>
      </div>

      {/* ---------- STUDY LAYOUT ---------- */}
      <div className="study__layout">
        <div className="study__main">
          {/* Toolbar */}
          <div className="study__toolbar">
            <div className="study__toolbar-group">
              <button
                type="button"
                className="tool-btn study__list-toggle"
                onClick={() => setSidebarOpen(true)}
              >
                <IconList width={16} height={16} /> Danh sách từ
              </button>
              <button
                type="button"
                className={`tool-btn ${hideLearned ? "is-active" : ""}`}
                aria-pressed={hideLearned}
                onClick={() => {
                  setHideLearned((v) => !v);
                  setFlipped(false);
                }}
              >
                <IconCheck width={16} height={16} /> Ẩn từ đã nhớ
              </button>
              <button
                type="button"
                className={`tool-btn tool-btn--star ${onlyMarked ? "is-active" : ""}`}
                aria-pressed={onlyMarked}
                onClick={() => {
                  setOnlyMarked((v) => !v);
                  setFlipped(false);
                }}
              >
                <IconStar width={16} height={16} filled={onlyMarked} /> Chỉ từ đánh dấu
              </button>
              <button type="button" className="tool-btn" onClick={doShuffle}>
                <IconShuffle width={16} height={16} /> Xáo trộn
              </button>
              {order ? (
                <button type="button" className="tool-btn" onClick={restoreOrder}>
                  <IconRotate width={16} height={16} /> Thứ tự gốc
                </button>
              ) : null}
            </div>
          </div>

          {/* Card stage */}
          <div className="study-stage">
            {card ? (
              <>
                <div className="study-stage__meta">
                  <span className="study-stage__counter">
                    Từ {String(card.stt).padStart(2, "0")}
                    <span>/ {entries.length}</span>
                  </span>
                  <button
                    type="button"
                    className={`star-btn ${isMarked ? "is-marked" : ""}`}
                    onClick={toggleMarked}
                    aria-pressed={isMarked}
                    title="Đánh dấu từ cần ôn lại (S)"
                  >
                    <IconStar width={17} height={17} filled={isMarked} />
                    {isMarked ? "Đã đánh dấu" : "Đánh dấu sao"}
                  </button>
                </div>

                <div
                  className={`flashcard ${flipped ? "is-flipped" : ""}`}
                  onClick={toggleFlip}
                  onKeyDown={(e) => {
                    if (e.target !== e.currentTarget) return;
                    if (e.key === " " || e.key === "Enter") {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFlip();
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={
                    flipped
                      ? `${card.word}: nhấn để quay lại mặt trước`
                      : `Thẻ từ ${card.word}: nhấn để xem nghĩa`
                  }
                >
                  <div className="flashcard__inner">
                    {/* FRONT */}
                    <div
                      className="flashcard__face flashcard__face--front"
                      aria-hidden={flipped}
                    >
                      <div className="flashcard__front-top">
                        <span className="flashcard__eyebrow">
                          Chương {chapter.id} · {chapter.titleEn}
                        </span>
                        <span className={`pos-badge ${posClass(card.pos)}`}>
                          <b>{card.pos}</b> {POS_LABEL[card.pos].en}
                        </span>
                      </div>

                      <div className="flashcard__word-wrap">
                        <h2 className="flashcard__word">{card.word}</h2>
                        <button
                          type="button"
                          className="audio-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSpeak();
                          }}
                          aria-label={`Nghe phát âm: ${card.word}`}
                          title="Nghe phát âm (en-US)"
                        >
                          <IconVolume width={20} height={20} />
                        </button>
                      </div>

                      <div className="flashcard__front-bottom">
                        <span className="flashcard__tap">
                          <IconRotate width={15} height={15} />
                          Nhấn thẻ hoặc <kbd>Space</kbd> để xem nghĩa
                        </span>
                        <span className="flashcard__hint-vi">Nghĩa tiếng Việt &amp; ví dụ ở mặt sau</span>
                      </div>
                    </div>

                    {/* BACK */}
                    <div className="flashcard__face flashcard__face--back" aria-hidden={!flipped}>
                      <div className="flashcard__back-top">
                        <span className="flashcard__back-word">{card.word}</span>
                        <span className={`pos-badge ${posClass(card.pos)}`}>
                          <b>{card.pos}</b> {POS_LABEL[card.pos].vi}
                        </span>
                      </div>

                      <h2 className="flashcard__vi">{card.vi}</h2>

                      <div className="flashcard__block">
                        <span className="flashcard__label">Definition · Định nghĩa</span>
                        <p className="flashcard__def">{card.def}</p>
                      </div>

                      <div className="flashcard__block flashcard__block--example">
                        <span className="flashcard__label">Ví dụ trong ngữ cảnh tâm lý học</span>
                        <p className="flashcard__ex">“{card.ex}”</p>
                        <p className="flashcard__exvi">
                          <span aria-hidden="true">↳</span> {card.exVi}
                        </p>
                      </div>

                      {familyParts.length > 0 ? (
                        <div className="flashcard__block flashcard__block--family">
                          <span className="flashcard__label">Word family · Họ từ</span>
                          <div className="family-chips">
                            {familyParts.map((part) => (
                              <span key={part}>{part}</span>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Navigation + rating */}
                <div className="study-nav">
                  <button type="button" className="nav-btn" onClick={goPrev} title="Thẻ trước (←)">
                    <IconChevronLeft width={18} height={18} />
                    <span>Thẻ trước</span>
                  </button>
                  <button type="button" className="nav-btn nav-btn--flip" onClick={toggleFlip}>
                    <IconRotate width={17} height={17} />
                    <span>{flipped ? "Xem từ tiếng Anh" : "Lật thẻ xem nghĩa"}</span>
                  </button>
                  <button type="button" className="nav-btn" onClick={goNext} title="Thẻ sau (→)">
                    <span>Thẻ sau</span>
                    <IconChevronRight width={18} height={18} />
                  </button>
                </div>

                <div className="study-rate">
                  <button
                    type="button"
                    className="rate-btn rate-btn--again"
                    onClick={() => rate(false)}
                    title="Chưa nhớ (1)"
                  >
                    <span className="rate-btn__icon">
                      <IconX width={20} height={20} />
                    </span>
                    <span className="rate-btn__text">
                      <strong>Chưa nhớ</strong>
                      <small>Giữ thẻ lại để ôn vòng sau</small>
                    </span>
                    <kbd>1</kbd>
                  </button>
                  <button
                    type="button"
                    className={`rate-btn rate-btn--known ${isLearned ? "is-learned" : ""}`}
                    onClick={() => rate(true)}
                    title="Đã nhớ (2)"
                  >
                    <span className="rate-btn__icon">
                      <IconCheck width={20} height={20} />
                    </span>
                    <span className="rate-btn__text">
                      <strong>Đã nhớ</strong>
                      <small>{isLearned ? "Đã lưu vào tiến độ chương" : "Đánh dấu đã thuộc & lưu tiến độ"}</small>
                    </span>
                    <kbd>2</kbd>
                  </button>
                </div>

                <div className="shortcuts" aria-label="Phím tắt">
                  <span>
                    <kbd>Space</kbd> Lật thẻ
                  </span>
                  <span>
                    <kbd>←</kbd>
                    <kbd>→</kbd> Chuyển thẻ
                  </span>
                  <span>
                    <kbd>1</kbd> Chưa nhớ
                  </span>
                  <span>
                    <kbd>2</kbd> Đã nhớ
                  </span>
                  <span>
                    <kbd>S</kbd> Đánh dấu sao
                  </span>
                </div>
              </>
            ) : (
              emptyState
            )}
          </div>
        </div>

        {/* Sidebar / drawer */}
        {sidebarOpen ? (
          <button
            type="button"
            className="study-backdrop"
            aria-label="Đóng danh sách từ"
            onClick={() => setSidebarOpen(false)}
          />
        ) : null}

        <aside
          className={`study-sidebar ${sidebarOpen ? "is-open" : ""}`}
          aria-label="Danh sách từ của chương"
        >
          <div className="study-sidebar__head">
            <div>
              <h2>Danh sách từ</h2>
              <p>
                {deck.length}/{entries.length} thẻ trong bộ hiện tại
              </p>
            </div>
            <button
              type="button"
              className="icon-btn study-sidebar__close"
              onClick={() => setSidebarOpen(false)}
              aria-label="Đóng danh sách từ"
            >
              <IconX width={18} height={18} />
            </button>
          </div>

          <label className="sidebar-search">
            <IconSearch width={16} height={16} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm từ tiếng Anh hoặc nghĩa..."
              aria-label="Tìm từ trong chương"
            />
            {search ? (
              <button
                type="button"
                className="sidebar-search__clear"
                onClick={() => setSearch("")}
                aria-label="Xoá tìm kiếm"
              >
                <IconX width={14} height={14} />
              </button>
            ) : null}
          </label>

          <div className="sidebar-list" ref={listRef}>
            {visibleWords.length === 0 ? (
              <p className="sidebar-list__empty">
                {deck.length === 0
                  ? "Bộ thẻ hiện tại đang trống."
                  : `Không có từ nào khớp với “${search.trim()}”.`}
              </p>
            ) : (
              visibleWords.map((entry) => {
                const current = card?.id === entry.id;
                const done = learned.has(entry.id);
                const starred = marked.has(entry.id);
                return (
                  <button
                    key={entry.id}
                    type="button"
                    className={`word-item ${current ? "is-current" : ""} ${done ? "is-done" : ""}`}
                    onClick={() => jumpTo(entry)}
                    aria-current={current ? "true" : undefined}
                  >
                    <span className="word-item__no">{String(entry.stt).padStart(2, "0")}</span>
                    <span className="word-item__text">
                      <strong>{entry.word}</strong>
                      <small>{entry.vi}</small>
                    </span>
                    <span className="word-item__icons">
                      {starred ? <IconStar width={13} height={13} filled /> : null}
                      {done ? (
                        <span className="word-item__check" title="Đã nhớ">
                          <IconCheck width={11} height={11} />
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="study-sidebar__foot">
            <p>
              Tiến độ được lưu tự động trên trình duyệt này. Từ đánh dấu ★ sẽ được ưu tiên ôn lại trước
              kỳ thi.
            </p>
            <button type="button" className="danger-link" onClick={resetChapterProgress}>
              <IconRotate width={14} height={14} /> Xoá tiến độ chương này
            </button>
          </div>
        </aside>
      </div>

      {/* Toast */}
      <div className={`toast ${toast ? "is-visible" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
