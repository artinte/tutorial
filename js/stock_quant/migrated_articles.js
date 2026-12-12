import {migratedArticlesPart1} from "./migrated_articles_part1.js";
import {migratedArticlesPart2} from "./migrated_articles_part2.js";
import {migratedArticlesPart3} from "./migrated_articles_part3.js";
import {migratedArticlesPart4} from "./migrated_articles_part4.js";

const articles=[...migratedArticlesPart1,...migratedArticlesPart2,...migratedArticlesPart3,...migratedArticlesPart4];

const groups=[
{id:"stock-foundation",title:"股票基础与公司研究",englishTitle:"Stock Market & Company Fundamentals",description:"从股票本质、市场结构和交易制度，逐步进入公司经营、财务分析、成长性、估值与投资框架。",order:["stock_origin","stock_company","stock_types","stock_market","stock_index","market_cycle","stock_quote","company_analysis","financial_statements","financial_metrics","company_growth","investment_risk","stock_valuation","investment_framework"]},
{id:"market-data",title:"行情数据与市场微观结构",englishTitle:"Market Data Engineering",description:"理解实时与历史行情、K 线、报价字段、成交数据、价格变化、涨跌停和交易状态。",order:["market_data_basics","realtime_quote","historical_data","kline_basics","kline_periods","quote_fields","tick_order_book","price_change","price_limits","trading_status"]},
{id:"technical-analysis",title:"技术分析与价格行为",englishTitle:"Technical Analysis",description:"从价格与成交量开始，学习支撑阻力、移动平均线及技术分析在回测中的应用。",order:["price_volume","support_resistance","moving_average","backtest"]},
{id:"quant-research",title:"量化研究完整流程",englishTitle:"Quantitative Research Workflow",description:"从研究目标、数据工程、因子、策略、组合、回测到实盘工程，建立完整量化研究流程。",order:["index"]}
];

export const migratedChapters=groups.map(group=>({
 id:group.id,
 number:"",
 title:group.title,
 englishTitle:group.englishTitle,
 description:group.description,
 objectives:[],
 sections:group.order.flatMap(name=>{
  const article=articles.find(item=>item.file===name+".html");
  if(!article)throw new Error("Missing migrated article: "+name);
  return article.sections.map(section=>({...section,outcomes:[`能够解释“${section.title}”的核心概念，并归纳其在股票研究中的应用场景。`]}));
 })
}));

export const migratedArticleStats={
 articleCount:articles.length,
 lessonCount:migratedChapters.reduce((n,chapter)=>n+chapter.sections.length,0),
 blockCount:migratedChapters.reduce((n,chapter)=>n+chapter.sections.reduce((m,section)=>m+section.content.length,0),0),
 nativeTypes:[...new Set(migratedChapters.flatMap(chapter=>chapter.sections.flatMap(section=>section.content.map(block=>block.type))))].sort()
};
