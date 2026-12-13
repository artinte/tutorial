import introduction from "./introduction.js";
import { COURSE as courseMeta } from "./course.js";
import { chapter01 } from "./chapter01.js";
import { chapter02 } from "./chapter02.js";
import { chapter03 } from "./chapter03.js";
import { chapter04 } from "./chapter04.js";
import { chapter05 } from "./chapter05.js";
import { chapter06 } from "./chapter06.js";
import { chapter07 } from "./chapter07.js";
import { chapter08 } from "./chapter08.js";
import { migratedChapters } from "./migrated_articles.js";

export const COURSE_ID = "stock_quant";
export const COURSE = { ...courseMeta, introduction };

// 原生量化研究章节本身已经是“节（文章）+ 正文小标题”的结构，不再额外包一层目录分组。
const coreChapters = [chapter01, chapter02, chapter03, chapter04, chapter05, chapter06, chapter07, chapter08];

export const chapters = [...migratedChapters, ...coreChapters];
export default chapters;
