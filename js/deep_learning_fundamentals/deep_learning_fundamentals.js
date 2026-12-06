/* =========================================================
   DEEP LEARNING FUNDAMENTALS
   main.js
   ========================================================= */

import {
    COURSE_ID,
    COURSE,
    chapters
} from "./chapters.js";

import { createCourseReader } from "../shared/course_reader.js";
import { initContentInteractions } from "../shared/content_renderer.js";


/* =========================================================
   DOM 工具
   ========================================================= */

const $ = (selector, root = document) =>
    root.querySelector(selector);

const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];


function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


function scrollToElement(element, offset = 24) {
    if (!element) {
        return;
    }

    const top =
        element.getBoundingClientRect().top +
        window.scrollY -
        offset;

    window.scrollTo({
        top,
        behavior: "smooth"
    });
}


/* =========================================================
   状态
   ========================================================= */

let reader = null;

const state = {
    currentChapterId: null,
    currentSectionId: null,

    expandedChapters: new Set(),

    completedSections: new Set(),

    fontSize: 16,

    searchQuery: "",

    observer: null,

    toastTimer: null
};


const STORAGE_KEY =
    `${COURSE_ID}:learning-progress`;

const FONT_STORAGE_KEY =
    `${COURSE_ID}:reader-font-size`;


/* =========================================================
   初始化课程状态
   ========================================================= */

function initializeState() {
    const firstChapter = chapters[0];

    if (!firstChapter) {
        return;
    }

    state.currentChapterId =
        firstChapter.id;

    state.currentSectionId =
        firstChapter.sections?.[0]?.id ?? null;

    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "{}"
        );

        if (Array.isArray(saved.completedSections)) {
            state.completedSections =
                new Set(saved.completedSections);
        }

        if (saved.currentChapterId) {
            const chapter = chapters.find(
                item => item.id === saved.currentChapterId
            );

            if (chapter) {
                state.currentChapterId = chapter.id;
            }
        }

        if (saved.currentSectionId) {
            state.currentSectionId =
                saved.currentSectionId;
        }

    } catch (error) {
        console.warn("读取学习进度失败：", error);
    }

    try {
        const savedFontSize = Number(
            localStorage.getItem(FONT_STORAGE_KEY)
        );

        if (
            Number.isFinite(savedFontSize) &&
            savedFontSize >= 14 &&
            savedFontSize <= 22
        ) {
            state.fontSize = savedFontSize;
        }
    } catch {
        // 忽略字号读取失败
    }

    state.expandedChapters.add(
        state.currentChapterId
    );

    applyFontSize();
}


/* =========================================================
   基础数据工具
   ========================================================= */

function getChapter(chapterId) {
    return chapters.find(
        chapter => chapter.id === chapterId
    ) ?? null;
}


function getCurrentChapter() {
    return getChapter(
        state.currentChapterId
    );
}


function getAllSections() {
    return chapters.flatMap(chapter =>
        (chapter.sections || []).map(section => ({
            ...section,
            chapterId: chapter.id,
            chapterNumber: chapter.number,
            chapterTitle: chapter.title
        }))
    );
}


function getSectionCount() {
    return chapters.reduce(
        (total, chapter) =>
            total + (chapter.sections?.length || 0),
        0
    );
}


function getCompletedCount() {
    return state.completedSections.size;
}


function getProgress() {
    const total = getSectionCount();

    if (!total) {
        return 0;
    }

    return Math.min(
        100,
        Math.round(
            getCompletedCount() / total * 100
        )
    );
}


function getChapterProgress(chapter) {
    const total =
        chapter.sections?.length || 0;

    if (!total) {
        return 0;
    }

    const completed =
        chapter.sections.filter(section =>
            state.completedSections.has(section.id)
        ).length;

    return Math.round(
        completed / total * 100
    );
}


function isChapterCompleted(chapter) {
    return (
        chapter.sections?.length > 0 &&
        chapter.sections.every(section =>
            state.completedSections.has(section.id)
        )
    );
}


/* =========================================================
   持久化学习进度
   ========================================================= */

function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                currentChapterId:
                    state.currentChapterId,

                currentSectionId:
                    state.currentSectionId,

                completedSections:
                    [...state.completedSections]
            })
        );
    } catch (error) {
        console.warn("保存学习进度失败：", error);
    }
}


/* =========================================================
   提示消息
   ========================================================= */

function showToast(message) {
    const toast = $("#toast");

    if (!toast) {
        return;
    }

    toast.textContent = message;
    toast.classList.add("visible");

    clearTimeout(state.toastTimer);

    state.toastTimer = setTimeout(() => {
        toast.classList.remove("visible");
    }, 2400);
}


/* =========================================================
   搜索
   ========================================================= */

function normalizeSearchText(value) {
    return String(value || "")
        .toLowerCase()
        .trim();
}


function sectionMatches(section, query) {
    if (!query) {
        return true;
    }

    const searchable = normalizeSearchText([
        section.id,
        section.title,
        section.intro,
        ...(section.keywords || []),
        ...(section.content || []).map(block =>
            typeof block === "string"
                ? block
                : JSON.stringify(block)
        )
    ].join(" "));

    return searchable.includes(query);
}


function chapterMatches(chapter, query) {
    if (!query) {
        return true;
    }

    const chapterText = normalizeSearchText([
        chapter.title,
        chapter.description,
        chapter.englishTitle,
        chapter.number,
        ...(chapter.objectives || [])
    ].join(" "));

    if (chapterText.includes(query)) {
        return true;
    }

    return (chapter.sections || []).some(section =>
        sectionMatches(section, query)
    );
}


/* =========================================================
   左侧章节导航
   ========================================================= */

function renderChapterSidebar() {
    const container = $("#chapterList");

    if (!container) {
        return;
    }

    const query =
        normalizeSearchText(state.searchQuery);

    const visibleChapters =
        chapters.filter(chapter =>
            chapterMatches(chapter, query)
        );

    container.innerHTML =
        visibleChapters.map(chapter => {
            const active =
                chapter.id === state.currentChapterId;

            const completed =
                isChapterCompleted(chapter);

            const progress =
                getChapterProgress(chapter);

            return `
                <button
                    class="
                        chapter-nav-item
                        ${active ? "active" : ""}
                    "
                    type="button"
                    data-open-chapter="${escapeHTML(chapter.id)}"
                >

                    <span class="chapter-nav-number">
                        ${escapeHTML(chapter.number)}
                    </span>

                    <span class="chapter-nav-copy">

                        <strong>
                            ${escapeHTML(chapter.title)}
                        </strong>

                        <small>
                            ${completed
                    ? "已完成"
                    : `${progress}% · ${chapter.sections.length} 小节`
                }
                        </small>

                    </span>

                    ${completed
                    ? '<span class="chapter-nav-check">✓</span>'
                    : ""
                }

                </button>
            `;
        }).join("");

    $("#sidebarChapterCount").textContent =
        `${visibleChapters.length} 章`;

    updateProgressUI();
}


/* =========================================================
   章节路线图
   ========================================================= */

function renderRoadmap() {
    const container = $("#roadmapList");
    const empty = $("#searchEmpty");

    if (!container) {
        return;
    }

    const query =
        normalizeSearchText(state.searchQuery);

    const visibleChapters =
        chapters.filter(chapter =>
            chapterMatches(chapter, query)
        );

    container.innerHTML =
        visibleChapters.map(chapter => {
            const expanded =
                state.expandedChapters.has(chapter.id) ||
                Boolean(query);

            const current =
                state.currentChapterId === chapter.id;

            const sections =
                chapter.sections || [];

            const progress =
                getChapterProgress(chapter);

            const completedCount =
                sections.filter(section =>
                    state.completedSections.has(section.id)
                ).length;

            const filteredSections =
                query
                    ? sections.filter(section =>
                        sectionMatches(section, query) ||
                        normalizeSearchText(
                            chapter.title
                        ).includes(query)
                    )
                    : sections;


            /* =================================================
               小节链接
               ================================================= */

            const lessonHTML =
                filteredSections.map(section => {

                    const completed =
                        state.completedSections.has(section.id);


                    return `
                        <button
                            class="
                                lesson-link
                                ${completed ? "completed" : ""}
                            "
                            type="button"
                            data-open-section="${escapeHTML(section.id)}"
                            data-open-chapter="${escapeHTML(chapter.id)}"
                        >

                            <span class="lesson-link-number">
                                ${escapeHTML(section.id)}
                            </span>

                            <span class="lesson-link-copy">

                                <strong>
                                    ${escapeHTML(section.title)}
                                </strong>

                                <small>
                                    ${escapeHTML(
                        section.intro ||
                        section.description ||
                        "学习核心概念、原理与实践方法。"
                    )}
                                </small>

                            </span>

                            ${completed
                            ? '<span class="lesson-link-status">✓</span>'
                            : ""
                        }

                        </button>
                    `;
                }).join("");


            return `
                <article
                    class="
                        chapter-card
                        ${expanded ? "expanded" : ""}
                        ${current ? "current" : ""}
                    "
                    data-chapter-card="${escapeHTML(chapter.id)}"
                >

                    <div
                        class="chapter-card-header"
                        role="button"
                        tabindex="0"
                        aria-expanded="${expanded}"
                        aria-controls="chapter-lessons-${escapeHTML(chapter.id)}"
                        aria-label="${escapeHTML(chapter.title)}，${completedCount}/${chapter.sections.length} 个小节已完成，${expanded ? "收起" : "展开"}章节"
                        data-toggle-chapter="${escapeHTML(chapter.id)}"
                    >

                        <div class="chapter-card-number">
                            ${escapeHTML(chapter.number)}
                        </div>

                        <div class="chapter-card-info">

                            <h3>
                                ${escapeHTML(chapter.title)}
                            </h3>

                            <p>
                                ${escapeHTML(
                chapter.description || ""
            )}
                            </p>

                        </div>

                        <div class="chapter-card-meta">

                            <div class="chapter-card-progress">
                                <span class="chapter-card-count">
                                    ${completedCount} / ${sections.length} 小节 · ${progress}%
                                </span>
                                <span class="chapter-progress-track" role="progressbar" aria-label="本章学习进度" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">
                                    <span class="chapter-progress-fill" style="width: ${progress}%"></span>
                                </span>
                            </div>

                            <span class="chapter-card-arrow">
                                ⌄
                            </span>

                        </div>

                    </div>


                    <div class="chapter-card-body" id="chapter-lessons-${escapeHTML(chapter.id)}">

                        <div class="chapter-card-divider"></div>

                        <div class="chapter-lesson-list">
                            ${lessonHTML}
                        </div>

                    </div>

                </article>
            `;
        }).join("");


    const noResults =
        visibleChapters.length === 0;


    empty?.classList.toggle(
        "hidden",
        !noResults
    );


    container.classList.toggle(
        "hidden",
        noResults
    );


    $("#resultSummary").textContent =
        query
            ? `找到 ${visibleChapters.length} 个相关章节`
            : `共 ${chapters.length} 个章节 · ${getSectionCount()} 个学习小节`;


    renderChapterSidebar();
}


/* =========================================================
   章节前后导航
   ========================================================= */

function getPreviousChapter(chapter) {
    const index =
        chapters.findIndex(item => item.id === chapter.id);

    if (index <= 0) {
        return null;
    }

    return chapters[index - 1];
}


function getNextChapter(chapter) {
    const index =
        chapters.findIndex(item => item.id === chapter.id);

    if (
        index < 0 ||
        index >= chapters.length - 1
    ) {
        return null;
    }

    return chapters[index + 1];
}


/* =========================================================
   切换章节
   ========================================================= */

function openChapter(chapterId, options = {}) {
    const chapter = getChapter(chapterId);

    if (!chapter) {
        return;
    }

    state.currentChapterId =
        chapter.id;

    state.expandedChapters.add(
        chapter.id
    );

    if (chapter.sections.length) {
        state.currentSectionId =
            chapter.sections[0].id;
    }

    saveProgress();

    renderRoadmap();

    if (options.scroll !== false) {
        scrollToElement(
            $(`[data-chapter-card="${CSS.escape(chapter.id)}"]`),
            24
        );
    }
}


/* =========================================================
   打开具体小节
   ========================================================= */

function openSection(chapterId, sectionId) {
    if (!reader) return false;
    return reader.open(chapterId, sectionId);
}


/* =========================================================
   学习进度操作
   ========================================================= */

function toggleSectionComplete(sectionId) {
    if (state.completedSections.has(sectionId)) {
        state.completedSections.delete(sectionId);

        showToast("已取消本节完成状态。");
    } else {
        state.completedSections.add(sectionId);

        showToast("已完成本节学习。");
    }

    saveProgress();

    renderRoadmap();
}


function markChapterComplete(chapter) {
    const sections =
        chapter.sections || [];

    if (!sections.length) {
        return;
    }

    const completed =
        isChapterCompleted(chapter);

    if (completed) {
        sections.forEach(section => {
            state.completedSections.delete(
                section.id
            );
        });

        showToast("已取消本章完成状态。");
    } else {
        sections.forEach(section => {
            state.completedSections.add(
                section.id
            );
        });

        showToast("恭喜你，已完成本章学习！");
    }

    saveProgress();

    renderRoadmap();
}


function updateProgressUI() {
    const progress = getProgress();

    $("#sidebarProgressText").textContent =
        `${progress}%`;

    $("#sidebarProgressFill").style.width =
        `${progress}%`;

    $("#sidebarProgressHint").textContent =
        progress === 100
            ? "全部小节已完成，恭喜你！"
            : progress === 0
                ? "完成第一个小节，开启你的学习旅程。"
                : `已经完成 ${getCompletedCount()} 个小节，继续保持。`;

    $("#statChapterCount").textContent =
        String(chapters.length);

    $("#statSectionCount").textContent =
        String(getSectionCount());
}


/* =========================================================
   当前阅读小节高亮
   ========================================================= */

function observeSections() {
    if (state.observer) {
        state.observer.disconnect();
    }

    const sections =
        $$(".article-section[data-section-id]");

    if (!sections.length) {
        return;
    }

    state.observer = new IntersectionObserver(
        entries => {
            const visibleEntries =
                entries.filter(entry =>
                    entry.isIntersecting
                );

            if (!visibleEntries.length) {
                return;
            }

            visibleEntries.sort((a, b) =>
                a.boundingClientRect.top -
                b.boundingClientRect.top
            );

            const current =
                visibleEntries[0].target;

            const sectionId =
                current.dataset.sectionId;

            if (!sectionId) {
                return;
            }

            state.currentSectionId =
                sectionId;

            $$(".toc-link").forEach(link => {
                link.classList.toggle(
                    "active",
                    link.dataset.tocSection === sectionId
                );
            });

        },
        {
            root: null,
            rootMargin: "-110px 0px -65% 0px",
            threshold: 0
        }
    );

    sections.forEach(section => {
        state.observer.observe(section);
    });
}


/* =========================================================
   复制代码
   ========================================================= */

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);

        showToast("代码已复制。");

    } catch {
        const textarea =
            document.createElement("textarea");

        textarea.value = text;

        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);

        textarea.select();

        const success =
            document.execCommand("copy");

        textarea.remove();

        showToast(
            success
                ? "代码已复制。"
                : "复制失败，请手动选择代码。"
        );
    }
}


function bindCopyButtons() {
    $$("[data-copy-code]").forEach(button => {
        button.addEventListener("click", () => {
            const code =
                $("code", button.closest(".code-block"));

            if (!code) {
                return;
            }

            copyText(code.textContent || "");
        });
    });
}


/* =========================================================
   字号调整
   ========================================================= */

function applyFontSize() {
    document.documentElement?.style?.setProperty(
        "--reader-font-size",
        `${state.fontSize}px`
    );

    try {
        localStorage.setItem(
            FONT_STORAGE_KEY,
            String(state.fontSize)
        );
    } catch {
        // 忽略存储失败
    }
}


function changeFontSize(delta) {
    state.fontSize = Math.min(
        22,
        Math.max(
            14,
            state.fontSize + delta
        )
    );

    applyFontSize();

    showToast(
        `正文大小：${state.fontSize}px`
    );
}


/* =========================================================
   URL 定位
   ========================================================= */

function readInitialLocation() {
    const params =
        new URLSearchParams(location.search);

    const chapterParam =
        params.get("chapter");

    if (chapterParam) {
        const chapter = chapters.find(item =>
            item.id === chapterParam ||
            item.number === chapterParam
        );

        if (chapter) {
            state.currentChapterId =
                chapter.id;

            state.expandedChapters.add(
                chapter.id
            );
        }
    }

    const hash =
        decodeURIComponent(
            location.hash.replace(/^#/, "")
        );

    if (!hash) {
        return;
    }

    const matchedSection =
        getAllSections().find(section =>
            section.id === hash
        );

    if (matchedSection) {
        state.currentChapterId =
            matchedSection.chapterId;

        state.currentSectionId =
            matchedSection.id;

        state.expandedChapters.add(
            matchedSection.chapterId
        );
    }
}


/* =========================================================
   搜索事件
   ========================================================= */

function handleSearch(value) {
    state.searchQuery = value;

    renderRoadmap();
}


function bindSearch() {
    const input =
        $("#courseSearch");

    input?.addEventListener(
        "input",
        event => {
            handleSearch(
                event.target.value
            );
        }
    );

    const clearSearch = () => {
        if (input) {
            input.value = "";
        }

        state.searchQuery = "";

        renderRoadmap();
    };

    $("#clearSearch")?.addEventListener(
        "click",
        clearSearch
    );

    $("#emptyClearSearch")?.addEventListener(
        "click",
        clearSearch
    );

    document.addEventListener(
        "keydown",
        event => {
            const isSearchShortcut =
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k";

            if (isSearchShortcut) {
                event.preventDefault();

                input?.focus();
            }

            if (
                event.key === "Escape" &&
                document.activeElement === input
            ) {
                clearSearch();

                input.blur();
            }
        }
    );
}


/* =========================================================
   章节列表事件
   ========================================================= */

function bindRoadmapEvents() {

    $("#roadmapList")?.addEventListener(
        "click",
        event => {

            const lesson = event.target.closest("[data-open-section]");
            if (lesson) {
                openSection(
                    lesson.dataset.openChapter,
                    lesson.dataset.openSection
                );
                return;
            }

            const header =
                event.target.closest(
                    "[data-toggle-chapter]"
                );

            if (!header) {
                return;
            }

            if (
                event.target.closest(
                    ".lesson-link"
                )
            ) {
                return;
            }

            const chapterId =
                header.dataset.toggleChapter;

            if (
                state.expandedChapters.has(
                    chapterId
                )
            ) {

                state.expandedChapters.delete(
                    chapterId
                );

            } else {

                state.expandedChapters.add(
                    chapterId
                );
            }

            renderRoadmap();
        }
    );


    $("#roadmapList")?.addEventListener(
        "keydown",
        event => {

            if (
                event.key !== "Enter" &&
                event.key !== " "
            ) {
                return;
            }

            const header =
                event.target.closest(
                    "[data-toggle-chapter]"
                );

            if (!header) {
                return;
            }

            event.preventDefault();

            header.click();
        }
    );


    $("#chapterList")?.addEventListener(
        "click",
        event => {

            const button =
                event.target.closest(
                    "[data-open-chapter]"
                );

            if (!button) {
                return;
            }

            openChapter(
                button.dataset.openChapter
            );
        }
    );


    $("#expandAll")?.addEventListener(
        "click",
        () => {

            chapters.forEach(chapter => {

                state.expandedChapters.add(
                    chapter.id
                );

            });

            renderRoadmap();
        }
    );


    $("#collapseAll")?.addEventListener(
        "click",
        () => {

            state.expandedChapters.clear();

            renderRoadmap();
        }
    );
}


/* =========================================================
   章节导航事件
   ========================================================= */

function bindNavigationEvents() {
    const continueLearning = () => {
        const first = reader?.getFlatSections().find(
            node => !reader.isCompleted(node.section.id)
        ) || reader?.getFlatSections()[0];
        if (first) openSection(first.chapter.id, first.section.id);
    };

    $("#startLearning")?.addEventListener("click", continueLearning);
    $("#topbarStartLearning")?.addEventListener("click", continueLearning);

    const returnToOverview = target => {
        if (!$("#readerSection")?.classList.contains("hidden")) {
            $("#readerBack")?.click();
        }
        const element = $(target);
        if (element) scrollToElement(element, 92);
    };

    $("#topbarRoadmapButton")?.addEventListener("click", event => {
        event.preventDefault();
        returnToOverview("#course-roadmap");
    });

    $("#topbarStudyButton")?.addEventListener("click", event => {
        event.preventDefault();
        returnToOverview("#study-method");
    });
}


/* =========================================================
   启动
   ========================================================= */

function createReader() {
    reader = createCourseReader({
        course: { id: COURSE_ID, title: COURSE.title, chapters },
        tocMount: $("#readerToc"),
        articleMount: $("#readerArticle"),
        navMount: $("#readerNav"),
        progressMount: $("#readerProgress"),
        runCode: false,
        labels: {
            tocTitle: "深度学习基础 · 课程目录",
            previous: "上一节",
            next: "下一节",
            complete: "标记完成",
            completed: "已完成",
            progress: "当前课程",
            sectionUnit: "节"
        },
        onOpen: ({ chapter, section }) => {
            state.currentChapterId = chapter.id;
            state.currentSectionId = section.id;
            $("#top")?.classList.add("hidden");
            $("#course-roadmap")?.classList.add("hidden");
            $(".study-method")?.classList.add("hidden");
            $(".footer")?.classList.add("hidden");
            $("#readerSection")?.classList.remove("hidden");
            const url = new URL(window.location.href);
            url.searchParams.set("chapter", chapter.id);
            url.searchParams.set("lesson", section.id);
            window.history.pushState(null, "", url);
            window.scrollTo({ top: 0, behavior: "smooth" });
        },
        onProgress: stats => {
            if (!reader) return;
            state.completedSections = new Set(
                reader.getFlatSections()
                    .filter(node => reader.isCompleted(node.section.id))
                    .map(node => node.section.id)
            );
            updateProgressUI();
            renderRoadmap();
        }
    });
}

function init() {
    initializeState();
    createReader();
    state.completedSections = new Set(
        reader.getFlatSections()
            .filter(node => reader.isCompleted(node.section.id))
            .map(node => node.section.id)
    );
    initContentInteractions($("#readerArticle"));
    renderRoadmap();
    bindSearch();
    bindRoadmapEvents();
    bindNavigationEvents();

    $("#readerBack")?.addEventListener("click", () => {
        $("#readerSection")?.classList.add("hidden");
        $("#top")?.classList.remove("hidden");
        $("#course-roadmap")?.classList.remove("hidden");
        $(".study-method")?.classList.remove("hidden");
        $(".footer")?.classList.remove("hidden");
        reader?.clearActive();
        const url = new URL(window.location.href);
        url.searchParams.delete("chapter");
        url.searchParams.delete("lesson");
        window.history.pushState(null, "", url);
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const params = new URLSearchParams(window.location.search);
    const chapterId = params.get("chapter");
    const sectionId = params.get("lesson");
    if (chapterId && sectionId) {
        reader.open(chapterId, sectionId, { scroll: false });
    }

    window.DeepLearningFundamentals = { reader, course: COURSE, chapters };
}

init();