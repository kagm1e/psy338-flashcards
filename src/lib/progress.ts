const LEARNED_KEY = "psy338-learned-v1";
const MARKED_KEY = "psy338-marked-v1";
const POS_PREFIX = "psy338-pos-v1-";
const LAST_CHAPTER_KEY = "psy338-last-chapter-v1";
const WRITING_DRAFT_KEY = "psy338-writing-draft-v1";

function readIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeIds(key: string, ids: Iterable<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...ids]));
  } catch {
    /* bỏ qua lỗi localStorage */
  }
}

export function loadLearned(): Set<string> {
  return new Set(readIds(LEARNED_KEY));
}

export function saveLearned(ids: Iterable<string>) {
  writeIds(LEARNED_KEY, ids);
}

export function loadMarked(): Set<string> {
  return new Set(readIds(MARKED_KEY));
}

export function saveMarked(ids: Iterable<string>) {
  writeIds(MARKED_KEY, ids);
}

export function loadPosition(chapterId: number): string | null {
  try {
    const raw = localStorage.getItem(`${POS_PREFIX}${chapterId}`);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed.id === "string" ? parsed.id : null;
  } catch {
    return null;
  }
}

export function savePosition(chapterId: number, id: string) {
  try {
    localStorage.setItem(`${POS_PREFIX}${chapterId}`, JSON.stringify({ id }));
  } catch {
    /* bỏ qua lỗi localStorage */
  }
}

export function loadLastChapter(): number | null {
  try {
    const raw = localStorage.getItem(LAST_CHAPTER_KEY);
    const n = raw ? Number(raw) : NaN;
    return Number.isInteger(n) && n >= 1 && n <= 9 ? n : null;
  } catch {
    return null;
  }
}

export function saveLastChapter(chapterId: number) {
  try {
    localStorage.setItem(LAST_CHAPTER_KEY, String(chapterId));
  } catch {
    /* bỏ qua lỗi localStorage */
  }
}

export function loadWritingDraft(): string {
  try {
    return localStorage.getItem(WRITING_DRAFT_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveWritingDraft(text: string) {
  try {
    localStorage.setItem(WRITING_DRAFT_KEY, text);
  } catch {
    /* bỏ qua lỗi localStorage */
  }
}
