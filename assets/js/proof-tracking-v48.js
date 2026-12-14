/* PROOF. No third-party script or event queue until explicit opt-in on this host. */
(() => {
  'use strict';
  const host = location.hostname, hosts = ['proof-eg.vercel.app','proof2b.vercel.app'];
  if (location.protocol !== 'https:' || !hosts.includes(host) || window.PROOFTrack) return;
  const key = 'proof.analytics.consent.v2', sourceKey = 'proof.source.v2', id = 'G-Z8QFCG6T93';
  const path = location.pathname.replace(/\/index\.html$/, '/');
  const ar = path.startsWith('/ar/'), route = ar ? path.slice(3) : path;
  if (!new Set(['/', '/about/', '/blog/', '/blog/account-based-marketing-industrial/', '/blog/advertising-management-costs-egypt/', '/blog/approved-supplier-marketing/', '/blog/attract-industrial-customers/', '/blog/b2b-email-for-manufacturers/', '/blog/b2b-industrial-sales-strategies/', '/blog/confidential-industrial-content/', '/blog/egypt-export-markets/', '/blog/factory-crm-rfq-follow-up/', '/blog/factory-marketing-guide/', '/blog/factory-website-rfq-conversion/', '/blog/google-ads-vs-meta-ads/', '/blog/how-to-increase-factory-sales/', '/blog/industrial-brand-identity/', '/blog/industrial-marketing-egypt/', '/blog/industrial-product-launch/', '/blog/industrial-product-pages/', '/blog/industrial-seo-for-factories/', '/blog/industrial-video-marketing/', '/blog/linkedin-marketing-for-manufacturers/', '/blog/local-seo-industrial-suppliers/', '/blog/marketing-company-for-factories-egypt/', '/blog/marketing-industrial-trading-companies/', '/blog/marketing-management-in-factories/', '/blog/marketing-roi-for-factories/', '/blog/messages-without-sales/', '/blog/professional-product-catalog/', '/blog/recruiting-industrial-distributors/', '/blog/roas-and-profit/', '/blog/trade-show-lead-follow-up/', '/campaign-results/', '/contact/', '/resources/rfq/', '/services/', '/services/factory-photography/', '/services/factory-web-design/', '/services/industrial-seo/', '/social-media-design/']).has(route)) return;
  const events = new Set(['project_form_open','generate_lead','whatsapp_click','phone_click','email_click','service_view','showreel_play','campaign_results_view','social_click','rfq_start','rfq_submitted']);
  const networks = ['facebook','instagram','linkedin','youtube'];
  let choice = null, frame, queue = [], send, source, settings, banner;
  function read() {
    try {
      const value = localStorage.getItem(key);
      if (value === 'yes' || value === 'no') return value;
      if (localStorage.getItem('proof.analytics.consent.v1') === 'no') return 'no';
    } catch {}
    return null;
  }
  function clear() {
    try {
      sessionStorage.removeItem(sourceKey);
      for (const entry of document.cookie.split(';')) {
        const name = entry.split('=')[0].trim();
        if (/^(_ga(?:_|$)|_gid$|_gat|_gcl_)/.test(name)) {
          for (const domain of ['', '; domain='+host]) document.cookie = name+'=; Max-Age=0; path=/'+domain;
        }
      }
    } catch {}
  }
  function channel() {
    const campaign = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
    if (['google','bing','linkedin','facebook','instagram','youtube','whatsapp','newsletter'].includes(campaign)) return campaign;
    let ref = '';
    try { ref = new URL(document.referrer).hostname; } catch {}
    if (hosts.includes(ref)) {
      let prev;
      try { prev = sessionStorage.getItem(sourceKey); } catch {}
      if (ref === host && ['google','bing',...networks,'whatsapp','newsletter','direct','referral','proof'].includes(prev)) return prev;
      return 'proof';
    }
    if (/^(www\.)?google\.(com|com\.eg|eg)$/.test(ref)) return 'google';
    return ['bing',...networks].find(x=>ref===x+'.com'||ref.endsWith('.'+x+'.com')) || (ref ? 'referral':'direct');
  }
  function payload() {
    return {page_location:location.origin+path,page_referrer:'',page_title:route,
      proof_hostname:host,proof_page_path:path,proof_language:ar?'ar':'en',proof_source:source};
  }
  function emit(name, value) {
    if (choice !== 'yes' || !events.has(name)) return;
    const fields = payload();
    if (name==='social_click' && networks.includes(value)) fields.proof_social=value;
    if (name==='service_view' && typeof value==='string' && /^(strategy|creative|content|production|performance|digital|technology|web|integrated|services_page)$/i.test(value)) fields.proof_service=value;
    if (send) send(name,fields);
    else if (queue.length < 30) queue.push([name,fields]);
  }
  window.PROOFTrack = emit;
  function start() {
    if (choice!=='yes'||frame) return;
    source=channel();
    try {sessionStorage.setItem(sourceKey,source);} catch {}
    // Keep Enhanced Measurement away from outbound links, contact forms and RFQ text.
    const el=document.createElement('iframe');
    frame=el;
    el.hidden=true; el.style.display='none'; el.title='PROOF analytics'; el.referrerPolicy='no-referrer';
    el.onload=()=>{
      if (frame!==el || choice!=='yes' || send) return;
      const win=el.contentWindow;
      if (!el.contentDocument || !win || win.location.pathname!=='/assets/proof-measure.html') return;
      win.dataLayer=[];
      function tag(){win.dataLayer.push(arguments);}
      tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      tag('js',new Date());
      tag('config',id,{...payload(),send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:host});
      send=(name,params)=>tag('event',name,{...params,send_to:id});
      send('page_view',payload());
      for (const args of queue) send(...args);
      queue=[];
      const script=el.contentDocument.createElement('script');
      script.async=true;script.referrerPolicy='no-referrer';
      script.src='https://www.googletagmanager.com/gtag/js?id='+id;
      el.contentDocument.head.appendChild(script);
    };
    el.src='/assets/proof-measure.html';
    document.body.appendChild(el);
    if(route==='/services/') emit('service_view','services_page');
    if(route==='/campaign-results/') emit('campaign_results_view');
  }
  function render(open=false) {
    banner.hidden=!open && choice!==null;
    settings.hidden=!banner.hidden;
  }
  function choose(value, save=true) {
    choice=value;
    if(save) try {localStorage.setItem(key,value);} catch {}
    if(value==='yes') start();
    else {
      frame?.remove();frame=null;send=null;queue=[];clear();
    }
    render();
  }
  function init(){
    const tr=(a,b)=>ar?a:b;
    banner=document.createElement('aside');banner.id='proof-consent-v48';banner.dir=ar?'rtl':'ltr';
    banner.setAttribute('aria-label',tr('خيارات القياس','Analytics choices'));
    banner.innerHTML='<strong>'+tr('إحصاءات الزيارة','Visitor analytics')+'</strong><p>'+tr('تسمح لبروف باستخدام ملفات تعريف ارتباط Google Analytics لقياس الزيارات والنقرات على هذا النطاق؟ تقدر ترفض وتستخدم الموقع عادي وتغيّر اختيارك لاحقًا.','May PROOF use Google Analytics cookies to measure visits and clicks on this domain? You can decline, use the site and change your choice later.')+'</p><div><button type="button" data-choice="yes">'+tr('أوافق','Accept')+'</button><button type="button" data-choice="no">'+tr('أرفض','Decline')+'</button></div>';
    settings=document.createElement('button');settings.type='button';settings.id='proof-consent-settings-v48';
    settings.textContent=tr('خيارات القياس','Analytics choices');
    settings.onclick=()=>{render(true);banner.querySelector('button').focus();};
    banner.querySelectorAll('button').forEach(b=>b.onclick=()=>choose(b.dataset.choice));
    document.body.append(banner,settings);
    choose(read(),false);
    window.addEventListener('storage',e=>{if(e.key===key||e.key===null)choose(read(),false);});
    window.addEventListener('pageshow',e=>{if(e.persisted)choose(read(),false);});
    document.addEventListener('click',e=>{
      const a=e.target.closest?.('a[href]');
      if(!a)return;
      let u;try{u=new URL(a.href,location.href);}catch{return;}
      const h=u.hostname;
      if(u.protocol==='tel:')emit('phone_click');
      else if(u.protocol==='mailto:'||h==='mail.google.com')emit('email_click');
      else if(['wa.me','api.whatsapp.com','web.whatsapp.com','whatsapp.com'].includes(h))emit('whatsapp_click');
      else for(const s of networks) if(h===s+'.com'||h.endsWith('.'+s+'.com')||(s==='youtube'&&h==='youtu.be')){emit('social_click',s);break;}
    },true);
    document.getElementById('showreel-player')?.addEventListener('playing',()=>emit('showreel_play'),{once:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
