/* PROOF V48: first-party event bridge. Google tags load only after analytics consent. */
(()=>{'use strict';
const ID='GTM-5MBHP9VN', HOST='proof-eg.vercel.app', KEY='proof.analytics.consent.v1';
const eligible=location.hostname===HOST && location.protocol==='https:';
let choice='yes', loaded=false;
try{if(localStorage.getItem(KEY)==='no')choice='no'}catch(e){}
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments)}
const consent=(state)=>({analytics_storage:state,ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('consent','default',consent('denied'));
const path=location.pathname.replace(/\/index\.html$/,'/');
const lang=path==='/ar'||path.startsWith('/ar/')?'ar':'en';
const route=path.replace(/^\/ar(?=\/|$)/,'')||'/';
const allowed=new Set(['project_form_open','generate_lead','whatsapp_click','phone_click','email_click','service_view','showreel_play','campaign_results_view','social_click']);
const services=new Set(['Strategy','Creative','Content','Production','Performance','Digital','Technology','Web','Integrated','strategy','creative','content','production','performance','digital','web','integrated','services_page']);
const social=new Set(['facebook','instagram','linkedin','youtube']);
function emit(event,detail){if(!eligible||choice!=='yes'||!allowed.has(event))return;const payload={event,proof_page_path:path,proof_language:lang};if(event==='service_view'&&services.has(detail))payload.proof_service=detail;if(event==='social_click'&&social.has(detail))payload.proof_social=detail;window.dataLayer.push(payload)}
window.PROOFTrack=emit;
function pageEvents(){if(route==='/services/')emit('service_view','services_page');if(route==='/campaign-results/')emit('campaign_results_view')}
function start(){if(!eligible||loaded||choice!=='yes')return;loaded=true;gtag('consent','update',consent('granted'));gtag('set','url_passthrough',false);gtag('js',new Date());const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtm.js?id='+ID;tag.id='proof-gtm-v48';document.head.appendChild(tag);pageEvents()}
if(choice==='yes')start();
function setChoice(next){const previous=choice;choice=next;try{localStorage.setItem(KEY,next)}catch(e){}if(next==='yes')start();else{if(loaded){gtag('consent','update',consent('denied'));for(const c of document.cookie.split(';')){const name=c.split('=')[0].trim();if(/^(_ga(?:_|$)|_gid$|_gat|_gcl_)/.test(name)){for(const domain of ['',HOST,'.'+HOST])document.cookie=name+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'')}}}}render();if(previous==='yes'&&next==='no'&&loaded)location.reload()}
function render(){const banner=document.getElementById('proof-consent-v48');const settings=document.getElementById('proof-consent-settings-v48');if(banner)banner.hidden=choice!==null;if(settings)settings.hidden=choice===null}
function init(){const ar=lang==='ar';const banner=document.createElement('aside');banner.id='proof-consent-v48';banner.setAttribute('aria-label',ar?'تفضيلات الخصوصية':'Privacy preferences');banner.dir=ar?'rtl':'ltr';banner.innerHTML='<strong>'+ (ar?'تفضيلات التحليلات':'Analytics preferences')+'</strong><p>'+(ar?'نستخدم تحليلات Google بعد موافقتك لقياس أداء الموقع. يمكنك الرفض أو تغيير اختيارك في أي وقت. إرسال طلبات المشاريع يعمل دون الموافقة.':'We use Google Analytics with your permission to measure website performance. You can decline or change your choice at any time. Project requests work without analytics consent.')+'</p><div><button type="button" data-choice="no">'+(ar?'رفض التحليلات':'Decline analytics')+'</button><button type="button" data-choice="yes">'+(ar?'قبول التحليلات':'Accept analytics')+'</button></div>';banner.addEventListener('click',e=>{const b=e.target.closest('[data-choice]');if(b)setChoice(b.dataset.choice)});document.body.append(banner);
const settings=document.createElement('button');settings.type='button';settings.id='proof-consent-settings-v48';settings.textContent=ar?'تفضيلات الخصوصية':'Privacy preferences';settings.addEventListener('click',()=>{banner.hidden=false;settings.hidden=true;banner.querySelector('button').focus()});document.body.append(settings);render();
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const href=a.getAttribute('href')||'';let u;try{u=new URL(href,location.href)}catch(e){return}const host=u.hostname.toLowerCase();if(href.startsWith('tel:'))emit('phone_click');else if(href.startsWith('mailto:')||host==='mail.google.com')emit('email_click');else if(['wa.me','api.whatsapp.com','web.whatsapp.com','whatsapp.com'].includes(host))emit('whatsapp_click');else for(const s of social){if(host===s+'.com'||host.endsWith('.'+s+'.com')||(s==='youtube'&&host==='youtu.be')){emit('social_click',s);break}}},true);
const v=document.getElementById('showreel-player');if(v){let played=false;v.addEventListener('playing',()=>{if(!played){played=true;emit('showreel_play')}})}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
