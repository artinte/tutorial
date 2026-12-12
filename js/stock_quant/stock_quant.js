import { COURSE_ID, COURSE, chapters } from "./chapters.js";
import { createCourseReader } from "../shared/course_reader.js";
import { initContentInteractions } from "../shared/content_renderer.js";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let reader = null;
let currentChapterId = null;

document.addEventListener("DOMContentLoaded", init);

function init() {
    createReader();
    renderCourseStats();
    renderChapterGrid();
    bindEvents();
    initContentInteractions($("#lessonContent"));
    restoreRoute();

    window.StockQuantCourse = {
        reader,
        course: COURSE,
        chapters,
        getStats: () => reader.getOverallStats()
    };
}

function createReader() {
    reader = createCourseReader({
        course: { id: COURSE_ID, title: COURSE.title, chapters },
        tocMount: $("#chapterNavigation"),
        articleMount: $("#lessonContent"),
        navMount: $("#lessonActions"),
        progressMount: $("#sidebarProgressText"),
        runCode: false,
        labels: {
            tocTitle: "股票量化分析 · 学习目录",
            previous: "上一节",
            next: "下一节",
            complete: "标记完成",
            completed: "已完成"
        },
        onOpen: ({ chapter, section }) => {
            currentChapterId = chapter.id;
            $("#overviewView")?.classList.add("hidden");
            $("#lessonView")?.classList.remove("hidden");
            updateRoute(chapter.id, section.id);
            window.scrollTo({ top: 0, behavior: "smooth" });
        },
        onProgress: ({ completed, total, percent }) => {
            const progressText = $("#sidebarProgressText");
            if (progressText) progressText.textContent = `${completed} / ${total}`;
            const progressBar = $("#sidebarProgressBar");
            if (progressBar) progressBar.style.width = `${percent}%`;
            renderChapterGrid();
        }
    });
}

function getPracticeCount() {
    return chapters.reduce((total, chapter) => total + (chapter.sections || []).reduce(
        (count, section) => count + (section.content || []).reduce((sum, block) => {
            if (block.type === "practice") return sum + 1;
            if (block.type === "checklist") return sum + (block.items || []).length;
            return sum;
        }, 0),
        0
    ), 0);
}

function renderCourseStats() {
    const stats = reader.getOverallStats();
    if ($("#lessonCount")) $("#lessonCount").textContent = stats.total;
    if ($("#practiceCount")) $("#practiceCount").textContent = getPracticeCount();
    if ($("#sidebarProgressText")) $("#sidebarProgressText").textContent = `${stats.completed} / ${stats.total}`;
    if ($("#sidebarProgressBar")) $("#sidebarProgressBar").style.width = `${stats.percent}%`;
}

function renderChapterGrid() {
    const container = $("#chapterGrid");
    if (!container || !reader) return;

    container.innerHTML = chapters.map((chapter, index) => {
        const stats = reader.getChapterStats(chapter);
        const done = stats.total > 0 && stats.completed === stats.total;
        return `
            <button class="chapter-card stock-chapter-card" type="button" data-chapter-id="${escapeHTML(chapter.id)}">
                <span class="chapter-card-top">
                    <span class="chapter-number">CHAPTER ${String(index + 1).padStart(2, "0")}</span>
                    ${done ? '<span class="chapter-status">✓ 已完成</span>' : ""}
                </span>
                <strong>${escapeHTML(chapter.title)}</strong>
                <span class="chapter-english">${escapeHTML(chapter.englishTitle || "")}</span>
                <span class="chapter-description">${escapeHTML(chapter.description || "")}</span>
                <span class="chapter-meta">${stats.total} 个知识点 · ${stats.completed} 已完成 · 进入学习 →</span>
            </button>
        `;
    }).join("");

    $$(".stock-chapter-card", container).forEach(card => {
        card.addEventListener("click", () => openChapter(card.dataset.chapterId));
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

function openChapter(chapterId) {
    const chapter = chapters.find(item => item.id === chapterId);
    const first = chapter?.sections?.[0];
    if (first) openLesson(chapterId, first.id);
}

function openLesson(chapterId, lessonId) {
    reader.open(chapterId, lessonId);
}

function showOverview() {
    $("#lessonView")?.classList.add("hidden");
    $("#overviewView")?.classList.remove("hidden");
    if (currentChapterId) reader.setActiveChapter(currentChapterId);
    else reader.clearActive();
    updateRoute(currentChapterId, null);
    renderChapterGrid();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startCourse() {
    const first = reader.getFlatSections()[0];
    if (first) openLesson(first.chapter.id, first.section.id);
}

function continueCourse() {
    const next = reader.getFlatSections().find(item => !reader.isCompleted(item.section.id));
    if (next) openLesson(next.chapter.id, next.section.id);
    else startCourse();
}

function buildRouteUrl(chapterId, lessonId) {
    const url = new URL(window.location.href);
    url.searchParams.delete("chapter");
    url.searchParams.delete("lesson");
    if (chapterId) url.searchParams.set("chapter", chapterId);
    if (lessonId) url.searchParams.set("lesson", lessonId);
    return url;
}

function updateRoute(chapterId, lessonId) {
    const url = buildRouteUrl(chapterId, lessonId);
    if (url.href !== window.location.href) window.history.pushState({}, "", url);
}

function restoreRoute() {
    const params = new URLSearchParams(window.location.search);
    const chapterId = params.get("chapter");
    const lessonId = params.get("lesson");

    if (chapterId && lessonId && reader.open(chapterId, lessonId)) return;

    if (chapterId && chapters.some(chapter => chapter.id === chapterId)) {
        currentChapterId = chapterId;
        reader.setActiveChapter(chapterId);
    } else {
        currentChapterId = null;
        reader.clearActive();
    }

    $("#lessonView")?.classList.add("hidden");
    $("#overviewView")?.classList.remove("hidden");
}

function bindEvents() {
    $("#startButton")?.addEventListener("click", startCourse);
    $("#continueButton")?.addEventListener("click", continueCourse);
    $("#backOverviewButton")?.addEventListener("click", showOverview);
    $("#lessonBackButton")?.addEventListener("click", showOverview);
    window.addEventListener("popstate", restoreRoute);
}
