(()=>{'use strict';
const page=document.documentElement.dataset.proofPage;
const routes={"top": "/", "work": "/#work", "services": "/#services", "contact": "/contact/", "about": "/about/", "insights": "/blog/", "results": "/campaign-results/", "campaign-results": "/campaign-results/", "social-media-design": "/social-media-design/"}, articles={"1": "/blog/attract-industrial-customers/", "2": "/blog/google-ads-vs-meta-ads/", "3": "/blog/advertising-management-costs-egypt/", "4": "/blog/messages-without-sales/", "5": "/blog/professional-product-catalog/", "6": "/blog/roas-and-profit/", "7": "/blog/industrial-brand-identity/", "8": "/blog/b2b-industrial-sales-strategies/", "9": "/blog/egypt-export-markets/", "featured": "/blog/industrial-marketing-egypt/"}, related={"1": ["9", "8", "7"], "2": ["1", "3", "4"], "3": ["1", "2", "4"], "4": ["1", "2", "3"], "5": ["1", "2", "4"], "6": ["3", "2", "1"], "7": ["8", "9", "5"], "8": ["4", "7", "9"], "9": ["7", "8", "5"], "featured": ["9", "8", "7"]};
const isArticle=Object.prototype.hasOwnProperty.call(articles,page);
function readLang(){if(isArticle)return "ar";try{return sessionStorage.getItem('proof-site-lang')||'en'}catch(e){return 'en'}}
function saveLang(l){if(isArticle)return;try{sessionStorage.setItem('proof-site-lang',l)}catch(e){}}
function nav(id){if(routes[id])location.assign(routes[id]);}
function getText(el){return (el.getAttribute('data-en')||el.querySelector('[data-en]')?.getAttribute('data-en')||el.textContent||'').replace(/\s+/g,' ').trim()}
function stop(e){e.preventDefault();e.stopImmediatePropagation()}
function openForm(e){stop(e);window.PROOFOpenProjectForm?.()}
function article(id){if(articles[id]){try{if(page==='blog')sessionStorage.setItem('proof-blog-scroll',String(scrollY))}catch(e){}location.assign(articles[id])}}
function handler(e){if(e.type==='keydown'&&(!['Enter',' '].includes(e.key)||e.target.closest?.('a,button,input,textarea,select')))return;const node=e.target.closest?.('a,button,[role=link],.related-card,.trend,.feature,.article-card');if(!node)return;
 if(node.matches('[data-lang],[data-proof-language]')){saveLang(node.dataset.lang||node.dataset.proofLanguage);return;}
 if(node.closest('.proof-project-modal'))return;
 if(node.matches('[data-results-scroll]'))return;
 if(node.matches('[data-project-open],[data-open-modal="contact"]')){openForm(e);return;}
 if(page==='blog'){
 const f=node.closest('.feature');if(f){stop(e);article('featured');return;}
 const c=node.closest('.article-card');if(c){stop(e);article(c.dataset.article);return;}
 const t=node.closest('.trend');if(t){stop(e);article([4,2,6][[...document.querySelectorAll('.trending .trend')].indexOf(t)]);return;}
 }
 if(related[page]){
 const card=node.closest('.related-card');if(card){stop(e);article(related[page][[...document.querySelectorAll('.related-card')].indexOf(card)]);return;}
 if(node.matches('[data-proof-back],.blog-active') || (node.closest('header') && /^(Blog|المدونة)$/.test(getText(node)))){stop(e);try{sessionStorage.setItem('proof-blog-return','1')}catch(err){}location.assign('/blog/');return;}
 }
 const label=getText(node);const txtMap={Work:'work',Services:'services','Services⌄':'services','Services ⌄':'services','Explore Our Services':'services','تعرف على خدماتنا':'services','أعمالنا':'work','خدماتنا':'services','من نحن':'about','المدونة':'insights','تواصل معنا':'contact',About:'about','About Us':'about',Blog:'insights',Insights:'insights',Contact:'contact','Contact Us':'contact'};
 if(node.matches('[data-standalone],[data-disabled],[data-unlinked]')){
 if(/Start a Project|Let.s Talk|Contact Us|ابدأ مشروع/i.test(label)&&!txtMap[label]){openForm(e);return;}
 if(txtMap[label]){stop(e);nav(txtMap[label]);return;}
 }
 if(page==='blog'&&node.matches('.current')){stop(e);return;}
 if(page==='blog'&&node.matches('.brand,.footer-brand')){stop(e);nav('top');return;}
 let id=node.dataset.parentNav||node.dataset.nav;
 if(id&&routes[id]&&page!=='home'){stop(e);nav(id);return;}
 if(node.id==='tab-results'){stop(e);nav('campaign-results');return;}
 const h=node.getAttribute('href');if(h?.startsWith('#')&&routes[h.slice(1)]&& (page==='home'?['about','insights','campaign-results','social-media-design','results'].includes(h.slice(1)):['about','insights','work','services','contact','campaign-results','social-media-design','results'].includes(h.slice(1)))){stop(e);nav(h.slice(1));return;}
}
document.addEventListener('click',handler,true);document.addEventListener('keydown',handler,true);
// Legacy document messages are handled locally, not by hidden iframes.
window.addEventListener('message',e=>{if(e.source!==window||!e.data)return;let d=e.data;if(d.type==='proof-language-change')saveLang(d.lang);else if(d.type==='proof-insights-open')nav('insights');else if(['proof-about-nav','proof-gallery-nav','proof-campaign-nav','proof-blog-nav'].includes(d.type))nav(d.id);});
function ready(){
 if(page!=='home'){
 const lang=readLang();if(document.documentElement.lang!==lang){const b=document.querySelector('[data-lang="'+lang+'"]');if(b)b.click();else window.dispatchEvent(new MessageEvent('message',{data:{type:'proof-set-language',lang},source:window}));}
 // Some campaign translation layers rely on the original message event.
 if(page==='campaign'){window.dispatchEvent(new MessageEvent('message',{data:{type:'proof-set-language',lang},source:window}));window.dispatchEvent(new MessageEvent('message',{data:{type:'proof-psd-balanced-replay'},source:window}));window.dispatchEvent(new MessageEvent('message',{data:{type:'proof-v29-counter-play'},source:window}));}
 }
 if(page==='blog'){try{if(sessionStorage.getItem('proof-blog-return')){sessionStorage.removeItem('proof-blog-return');const y=Number(sessionStorage.getItem('proof-blog-scroll')||0);requestAnimationFrame(()=>scrollTo(0,y));}}catch(e){}}
 const back=document.querySelector('[data-proof-back]');if(back){const sync=()=>{back.textContent=document.documentElement.lang==='ar'?'العودة للمدونة ←':'← Back to Blog'};sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
 // Suspend decorative infinite animation outside the viewport, without altering entrance motion.
 if('IntersectionObserver'in window){const obs=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('proof-v40-paused',!e.isIntersecting)),{rootMargin:'150px'});document.querySelectorAll('.marquee-stack,.marquee-viewport').forEach(x=>obs.observe(x));}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();