import introduction from "./introduction.js";
import { COURSE as courseMeta } from "./course.js";
import { migratedChapters } from "./migrated_articles.js";

export const COURSE_ID = "stock_quant";
export const COURSE = { ...courseMeta, introduction };

// migrated_articles.js 是当前学习目录的唯一数据源。
// 课程目录、章节卡片、侧边栏导航和文章路由全部由这组章节数据生成，
// 不再把旧的量化专题章节追加到目录末尾，避免出现两套课程体系并列。
export const chapters = migratedChapters;
export default chapters;
