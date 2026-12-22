import { ch01 } from "./ch01";
import { ch02 } from "./ch02";
import { ch03 } from "./ch03";
import { ch04 } from "./ch04";
import { ch05 } from "./ch05";
import { ch06 } from "./ch06";
import { ch07 } from "./ch07";
import { ch08 } from "./ch08";
import { ch09 } from "./ch09";
import type { VocabEntry } from "./parse";

export interface Chapter {
  id: number;
  titleEn: string;
  titleVi: string;
  focusVi: string;
  focusEn: string;
  entries: VocabEntry[];
}

export const CHAPTERS: Chapter[] = [
  {
    id: 1,
    titleEn: "Learning Disability",
    titleVi: "Khó khăn học tập",
    focusVi:
      "Nhận diện khó khăn kéo dài trong đọc, viết hoặc toán; phân biệt khó khăn học tập với thiếu động lực; giải thích cách đánh giá và điều chỉnh trong lớp học.",
    focusEn:
      "Recognise persistent reading, writing or mathematics difficulties; distinguish difficulties from low motivation; explain assessment and classroom accommodations.",
    entries: ch01,
  },
  {
    id: 2,
    titleEn: "Depression",
    titleVi: "Trầm cảm",
    focusVi:
      "Nhận diện dấu hiệu cảnh báo và ảnh hưởng đến việc học; phân biệt đau khổ tâm lý có thể có với chẩn đoán được xác nhận; giải thích cách hỗ trợ và chuyển gửi.",
    focusEn:
      "Recognise warning signs and effects on school participation; distinguish possible distress from a confirmed diagnosis; explain supportive responses and referral.",
    entries: ch02,
  },
  {
    id: 3,
    titleEn: "School Bullying",
    titleVi: "Bắt nạt học đường",
    focusVi:
      "Phân biệt bắt nạt với xung đột thông thường; nhận diện các hình thức, vai trò và ảnh hưởng tâm lý; giải thích cách báo cáo an toàn và ứng phó của nhà trường.",
    focusEn:
      "Distinguish bullying from ordinary conflict; identify forms, roles and psychological effects; explain safe reporting and school responses.",
    entries: ch03,
  },
  {
    id: 4,
    titleEn: "ADHD",
    titleVi: "Rối loạn tăng động giảm chú ý",
    focusVi:
      "Phân biệt các miền triệu chứng; xem xét hành vi qua nhiều bối cảnh; đề xuất thói quen có cấu trúc, chỉ dẫn rõ ràng và hỗ trợ phù hợp.",
    focusEn:
      "Distinguish symptom domains; consider behaviour across settings; recommend structured routines, clear instructions and appropriate support.",
    entries: ch04,
  },
  {
    id: 5,
    titleEn: "Assessment and Evaluation",
    titleVi: "Đánh giá và lượng giá",
    focusVi:
      "Giải thích đánh giá đa nguồn, hạn chế của sàng lọc và sự khác biệt giữa độ tin cậy với độ hiệu lực.",
    focusEn:
      "Explain multiple-source assessment, screening limitations, and the difference between reliability and validity.",
    entries: ch05,
  },
  {
    id: 6,
    titleEn: "Counseling",
    titleVi: "Tham vấn",
    focusVi:
      "Giải thích các kỹ năng tham vấn, tính bảo mật và giới hạn của nó, cùng sự tham gia của học sinh trong việc đặt mục tiêu.",
    focusEn:
      "Explain counseling skills, confidentiality and its limits, and student involvement in setting goals.",
    entries: ch06,
  },
  {
    id: 7,
    titleEn: "Consultation",
    titleVi: "Tư vấn – Hợp tác",
    focusVi:
      "Phân biệt tư vấn (consultation) với tham vấn trực tiếp; ôn lại các mô hình tư vấn và quá trình ra quyết định chung.",
    focusEn:
      "Distinguish consultation from direct counseling; review consultation models and shared decision-making.",
    entries: ch07,
  },
  {
    id: 8,
    titleEn: "Cyberbullying",
    titleVi: "Bắt nạt trực tuyến",
    focusVi:
      "Nhận diện tổn hại trực tuyến và ảnh hưởng của nó; phân biệt ẩn danh với mạo danh; giải thích an toàn và báo cáo.",
    focusEn:
      "Identify online harm and its effects; distinguish anonymity from impersonation; explain safety and reporting.",
    entries: ch08,
  },
  {
    id: 9,
    titleEn: "Prevention & Intervention",
    titleVi: "Phòng ngừa & Can thiệp",
    focusVi:
      "Phân biệt hỗ trợ phổ quát (universal), có mục tiêu (targeted) và chuyên sâu (intensive); giải thích yếu tố nguy cơ và yếu tố bảo vệ. Giải thích cách đặt mục tiêu, đo lường đường cơ sở, theo dõi tiến độ và điều chỉnh hỗ trợ.",
    focusEn:
      "Distinguish universal, targeted and intensive support; explain risk and protective factors. Explain goal setting, baseline measurement, monitoring and adjustment of support.",
    entries: ch09,
  },
];

export const TOTAL_CARDS = CHAPTERS.reduce((sum, ch) => sum + ch.entries.length, 0);

export function getChapter(id: number): Chapter | undefined {
  return CHAPTERS.find((ch) => ch.id === id);
}

export const ALL_ENTRIES: VocabEntry[] = CHAPTERS.flatMap((ch) => ch.entries);
