const GROUPS=[
{id:"stock-foundation",title:"股票基础与公司研究",englishTitle:"Stock Market & Company Fundamentals",description:"从股票本质、市场结构和交易制度，逐步进入公司经营、财务分析、成长性、估值与投资框架。",directory:"stock_basic",files:["stock_origin.html","stock_company.html","stock_types.html","stock_market.html","stock_index.html","market_cycle.html","stock_quote.html","company_analysis.html","financial_statements.html","financial_metrics.html","company_growth.html","investment_risk.html","stock_valuation.html","investment_framework.html"]},
{id:"market-data",title:"行情数据与市场微观结构",englishTitle:"Market Data Engineering",description:"理解实时与历史行情、K 线、报价字段、成交数据、价格变化、涨跌停和交易状态。",directory:"market_data",files:["market_data_basics.html","realtime_quote.html","historical_data.html","kline_basics.html","kline_periods.html","quote_fields.html","tick_order_book.html","price_change.html","price_limits.html","trading_status.html"]},
{id:"technical-analysis",title:"技术分析与价格行为",englishTitle:"Technical Analysis",description:"从价格与成交量开始，学习支撑阻力、移动平均线及技术分析在回测中的应用。",directory:"technical_analysis",files:["price_volume.html","support_resistance.html","moving_average.html","backtest.html"]},
{id:"quant-research",title:"量化研究完整流程",englishTitle:"Quantitative Research Workflow",description:"把原始量化研究长文拆为连续课程小节，保留研究架构、数据、因子、策略、组合、回测和实盘工程细节。",directory:"quant_analysis",files:["index.html"]}
];

function sanitize(html,originalUrl,targetByFile){
 const t=document.createElement("template");t.innerHTML=html;
 t.content.querySelectorAll("script,iframe,object,embed,form,.article-next,.article-toc,.footer-note,.page-footer,.document-sidebar,.back-link").forEach(n=>n.remove());
 t.content.querySelectorAll("*").forEach(n=>[...n.attributes].forEach(a=>{
  const k=a.name.toLowerCase(),v=a.value.trim();
  if(k.startsWith("on")||((k==="href"||k==="src")&&/^javascript:/i.test(v))){n.removeAttribute(a.name);return;}
  if(k==="href"&&/\.html(?:$|#)/i.test(v)){try{const targetUrl=new URL(v,originalUrl),parts=targetUrl.pathname.split("/"),key=parts.slice(-2).join("/"),id=targetByFile.get(key);if(id){n.setAttribute("href","#");n.setAttribute("data-stock-target",id);}else{n.removeAttribute("href");}}catch{n.removeAttribute("href");}}
  if(k==="src"&&v&&!/^(https?:|data:|blob:|\/)/i.test(v)){try{n.setAttribute("src",new URL(v,originalUrl).href);}catch{n.removeAttribute("src");}}
 }));
 return t.innerHTML;
}
function splitSections(doc,root,articleId,title){
 const parts=[...root.querySelectorAll(":scope > .article-section")];
 if(parts.length)return parts.map((node,i)=>{const h=node.querySelector("h2,h3,h4"),copy=node.cloneNode(true);copy.querySelector("h2,h3,h4")?.remove();return{id:i===0?articleId:`${articleId}-${node.id||i+1}`,title:h?.textContent.trim()||`${title} · ${i+1}`,content:[{type:"html",html:copy.outerHTML}]};});
 if(root.classList.contains("document-content")){
  const steps=[...root.querySelectorAll(":scope > .step-content")];
  if(steps.length){
   const sections=[];const intro=root.querySelector(":scope > .notice");
   if(intro)sections.push({id:articleId,title:"量化研究导读",content:[{type:"html",html:intro.outerHTML}]});
   steps.forEach((node,i)=>{const heading=node.querySelector("h2,h3,h4"),copy=node.cloneNode(true);copy.querySelector("h2,h3,h4")?.remove();sections.push({id:!intro&&i===0?articleId:`${articleId}-step-${i+1}`,title:heading?.textContent.trim()||`${title} · ${i+1}`,content:[{type:"html",html:copy.outerHTML}]});});
   return sections;
  }
  const groups=[];let current=null;
  [...root.children].forEach(node=>{if(node.tagName==="H2"){if(current)groups.push(current);current={title:node.textContent.trim(),nodes:[node.cloneNode(true)]};}else if(current){current.nodes.push(node.cloneNode(true));}else if(node.tagName!=="H1"){current={title,nodes:[node.cloneNode(true)]};}});
  if(current)groups.push(current);
  if(groups.length>1)return groups.map((g,i)=>{const box=doc.createElement("div");g.nodes.forEach(n=>box.append(n));return{id:i===0?articleId:`${articleId}-part-${i+1}`,title:g.title||`${title} · ${i+1}`,content:[{type:"html",html:box.innerHTML}]};});
 }
 const copy=root.cloneNode(true);copy.querySelector("header.article-header,h1,.document-header,.footer-note")?.remove();
 return[{id:articleId,title,content:[{type:"html",html:copy.innerHTML}]}];
}
async function loadOne(group,file,targetByFile){
 const url=new URL(`../../html/stock_quant/content/${file.replace(/\.html$/i,"")}.html`,import.meta.url);
 const response=await fetch(url);if(!response.ok)throw new Error(`教材加载失败：${file}（HTTP ${response.status}）`);
 const doc=new DOMParser().parseFromString(await response.text(),"text/html");
 const root=doc.querySelector(".article-main,.document-content");if(!root)throw new Error(`无法识别教材正文：${file}`);
 const title=doc.querySelector(".article-header h1")?.textContent.trim()||doc.querySelector(".document-header h1")?.textContent.trim()||root.querySelector("h1")?.textContent.trim()||file;
 const lead=doc.querySelector(".article-lead")?.textContent.trim()||"";
 const originalUrl=new URL(`../../html/stock_quant/source/${group.directory}/${file}`,import.meta.url).href;
 const articleId=`source-${group.id}-${file.replace(/\.html$/i,"")}`;
 const sections=splitSections(doc,root,articleId,title);
 sections.forEach(s=>s.content=s.content.map(b=>({...b,html:sanitize(b.html,originalUrl,targetByFile)})));
 return{title,lead,sections:sections.map(s=>({...s,description:s.description||lead}))};
}
export async function loadOriginalArticleChapters(){
 const entries=GROUPS.flatMap(group=>group.files.map(file=>({group,file})));
 const targetByFile=new Map(entries.map(({group,file})=>[`${group.directory}/${file}`,`source-${group.id}-${file.replace(/\.html$/i,"")}`]));
 const loaded=await Promise.all(entries.map(({group,file})=>loadOne(group,file,targetByFile).then(article=>({group,file,article}))));
 return GROUPS.map(group=>({id:`source-${group.id}`,number:"",title:group.title,englishTitle:group.englishTitle,description:group.description,objectives:[],sections:loaded.filter(x=>x.group.id===group.id).flatMap(x=>x.article.sections)}));
}
