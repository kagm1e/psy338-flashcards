export type Pos = "n." | "v." | "adj." | "adv.";

export interface VocabEntry {
  id: string;
  chuong: number;
  stt: number;
  word: string;
  pos: Pos;
  vi: string;
  def: string;
  ex: string;
  exVi: string;
  family: string;
}

export const POS_LABEL: Record<Pos, { en: string; vi: string; short: string }> = {
  "n.": { en: "noun", vi: "danh từ", short: "n." },
  "v.": { en: "verb", vi: "động từ", short: "v." },
  "adj.": { en: "adjective", vi: "tính từ", short: "adj." },
  "adv.": { en: "adverb", vi: "trạng từ", short: "adv." },
};

export function parseRows(chuong: number, raw: string): VocabEntry[] {
  return raw
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length < 6) {
        throw new Error(`Dòng ${i + 1} chương ${chuong} thiếu trường: ${line.slice(0, 60)}`);
      }
      const [word, pos, vi, def, ex, exVi, family = ""] = parts;
      if (!["n.", "v.", "adj.", "adv."].includes(pos)) {
        throw new Error(`POS không hợp lệ ở chương ${chuong}, dòng ${i + 1}: ${pos}`);
      }
      return {
        id: `c${chuong}-${String(i + 1).padStart(2, "0")}`,
        chuong,
        stt: i + 1,
        word,
        pos: pos as Pos,
        vi,
        def,
        ex,
        exVi,
        family,
      };
    });
}
