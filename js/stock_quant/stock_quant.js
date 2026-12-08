import { COURSE_ID, COURSE, chapters } from "./course_data.js";
import { escapeHTML } from "../utils/html_escape.js";
import { createCourseReader } from "../shared/course_reader.js";
import { initContentInteractions } from "../shared/content_renderer.js";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
let reader=null,currentChapterId=null;
function init(){
 const sections=chapters.flatMap(c=>c.sections||[]);
 $("#lessonCount").textContent=String(sections.length);$("#practiceCount").textContent=String(sections.length);
 reader=createCourseReader({course:{id:COURSE_ID,title:COURSE.title,chapters},tocMount:$("#chapterNavigation"),articleMount:$("#lessonContent"),navMount:$("#lessonActions"),runCode:false,
 labels:{tocTitle:"股票量化分析 · 课程目录",previous:"上一节",next:"下一节",complete:"标记完成",completed:"已完成"},
 onOpen:({chapter,section})=>{currentChapterId=chapter.id;$("#overviewView").classList.add("hidden");$("#lessonView").classList.remove("hidden");updateRoute(chapter.id,section.id);window.window.window.scrollTo({top:0,behavior:"smooth"});},
 onProgress:({completed,total,percent})=>{$("#sidebarProgressText").textContent=completed+" / "+total;$("#sidebarProgressBar").style.width=percent+"%";renderChapterGrid();}});
 renderChapterGrid();initContentInteractions($("#lessonContent"));
 $("#startButton").addEventListener("click",startCourse);$("#continueButton").addEventListener("click",continueCourse);$("#backOverviewButton").addEventListener("click",showOverview);
 window.addEventListener("popstate",restoreRoute);restoreRoute();window.StockQuantCourse={reader,course:COURSE,chapters};
}
function renderChapterGrid(){const mount=$("#chapterGrid");if(!mount||!reader)return;mount.innerHTML=chapters.map((chapter,i)=>{const s=reader.getChapterStats(chapter),done=s.total>0&&s.completed===s.total;return `<article class="chapter-card" data-chapter-id="${escapeHTML(chapter.id)}" tabindex="0" role="button"><div class="chapter-card-top"><span class="chapter-number">CHAPTER ${String(i+1).padStart(2,"0")}</span>${done?'<span class="chapter-status">✓ 已完成</span>':""}</div><h3>${escapeHTML(chapter.title)}</h3><div class="chapter-english">${escapeHTML(chapter.englishTitle||"")}</div><p>${escapeHTML(chapter.description||"")}</p><div class="chapter-meta"><span>${s.total} 个知识点</span><span>${s.completed} 已完成</span><span>进入学习 →</span></div></article>`;}).join("");$$(".chapter-card",mount).forEach(card=>{const open=()=>{const c=chapters.find(x=>x.id===card.dataset.chapterId);if(c?.sections?.[0])reader.open(c.id,c.sections[0].id);};card.addEventListener("click",open);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});});}
function startCourse(){const n=reader.getFlatSections()[0];if(n)reader.open(n.chapter.id,n.section.id);}
function continueCourse(){const n=reader.getFlatSections().find(x=>!reader.isCompleted(x.section.id));if(n)reader.open(n.chapter.id,n.section.id);else toast("恭喜你，已经完成全部课程。");}
function showOverview(){const u=new URL(window.location.href);u.searchParams.delete("chapter");u.searchParams.delete("lesson");window.history.pushState({},"",u);$("#lessonView").classList.add("hidden");$("#overviewView").classList.remove("hidden");if(currentChapterId)reader.setActiveChapter(currentChapterId);else reader.clearActive();renderChapterGrid();scrollTo({top:0,behavior:"smooth"});}
function updateRoute(c,s){const u=new URL(window.location.href);u.searchParams.set("chapter",c);u.searchParams.set("lesson",s);if(u.href!==window.location.href)window.history.pushState({},"",u);}
function restoreRoute(){const p=new URLSearchParams(window.location.search),c=chapters.find(x=>x.id===p.get("chapter")),s=c?.sections?.find(x=>x.id===p.get("lesson"));if(s)reader.open(c.id,s.id);else{$("#lessonView").classList.add("hidden");$("#overviewView").classList.remove("hidden");}}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");window.setTimeout(()=>el.classList.remove("show"),2200);}
document.addEventListener("DOMContentLoaded",init,{once:true});
