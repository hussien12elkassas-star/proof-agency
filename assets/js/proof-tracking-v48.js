/* PROOF: cookieless measurement with a nonblocking notice and persistent opt-out. */
(() => {
  'use strict';
  const host = location.hostname, hosts = ['proof-eg.vercel.app','proof2b.vercel.app'];
  if (location.protocol !== 'https:' || !hosts.includes(host) || window.PROOFTrack) return;
  const key = 'proof.measurement.v3', noticeKey = 'proof.notice.v3', id = 'G-Z8QFCG6T93';
  const path = location.pathname.replace(/\/index\.html$/, '/');
  const ar = path.startsWith('/ar/'), route = ar ? path.slice(3) : path;
  if (!new Set(['/', '/about/', '/blog/', '/blog/account-based-marketing-industrial/', '/blog/advertising-management-costs-egypt/', '/blog/approved-supplier-marketing/', '/blog/attract-industrial-customers/', '/blog/b2b-email-for-manufacturers/', '/blog/b2b-industrial-sales-strategies/', '/blog/confidential-industrial-content/', '/blog/egypt-export-markets/', '/blog/factory-crm-rfq-follow-up/', '/blog/factory-marketing-guide/', '/blog/factory-website-rfq-conversion/', '/blog/google-ads-vs-meta-ads/', '/blog/how-to-increase-factory-sales/', '/blog/industrial-brand-identity/', '/blog/industrial-marketing-egypt/', '/blog/industrial-product-launch/', '/blog/industrial-product-pages/', '/blog/industrial-seo-for-factories/', '/blog/industrial-video-marketing/', '/blog/linkedin-marketing-for-manufacturers/', '/blog/local-seo-industrial-suppliers/', '/blog/marketing-company-for-factories-egypt/', '/blog/marketing-industrial-trading-companies/', '/blog/marketing-management-in-factories/', '/blog/marketing-roi-for-factories/', '/blog/messages-without-sales/', '/blog/professional-product-catalog/', '/blog/recruiting-industrial-distributors/', '/blog/roas-and-profit/', '/blog/trade-show-lead-follow-up/', '/campaign-results/', '/contact/', '/resources/rfq/', '/services/', '/services/factory-photography/', '/services/factory-web-design/', '/services/industrial-seo/', '/social-media-design/', '/blog/importer-sample-check/', '/blog/pre-show-buyer-meetings/', '/blog/oem-capability-statement/', '/blog/cad-download-decisions/', '/blog/plastic-packaging-buyers/', '/blog/metal-fabrication-rfq/', '/blog/machine-demo-qualification/', '/blog/distributor-part-number-search/', '/resources/industrial-marketing-tools/', '/resources/factory-enquiry-study/']).has(route)) return;
  const events = new Set(['project_form_open','generate_lead','whatsapp_click','phone_click','email_click','service_view','showreel_play','campaign_results_view','social_click','rfq_start','rfq_submitted','tool_print_click']);
  const networks = ['facebook','instagram','linkedin','youtube'];
  let choice = null, frame, queue = [], send, source, settings, banner;
  let pageCounted=false;
  const privacySignal=()=>navigator.globalPrivacyControl===true || navigator.doNotTrack==='1';
  function read() {
    if(privacySignal()) return 'off';
    try {
      const value=localStorage.getItem(key);
      if(value==='off'||value==='limited')return value;
      const prior=localStorage.getItem('proof.analytics.consent.v2');
      if(prior==='no'||(!prior&&localStorage.getItem('proof.analytics.consent.v1')==='no'))return 'off';
    } catch {return 'off';}
    return 'limited';
  }
  function clear() {
    try {
      sessionStorage.removeItem('proof.source.v2');
      for(const entry of document.cookie.split(';')){
        const name=entry.split('=')[0].trim();
        if(/^(_ga(?:_|$)|_gid$|_gat|_gcl_)/.test(name)){
          for(const domain of ['', '; domain='+host]) document.cookie=name+'=; Max-Age=0; path=/'+domain;
        }
      }
    } catch {}
  }
  function channel() {
    const campaign = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
    if (['google','bing','linkedin','facebook','instagram','youtube','whatsapp','newsletter'].includes(campaign)) return campaign;
    let ref = '';
    try { ref = new URL(document.referrer).hostname; } catch {}
    if (hosts.includes(ref)) return 'proof';
    if (/^(www\.)?google\.(com|com\.eg|eg)$/.test(ref)) return 'google';
    return ['bing',...networks].find(x=>ref===x+'.com'||ref.endsWith('.'+x+'.com')) || (ref ? 'referral':'direct');
  }
  function payload() {
    return {page_location:location.origin+path,page_referrer:'',page_title:route,
      proof_hostname:host,proof_page_path:path,proof_language:ar?'ar':'en',proof_source:source};
  }
  function emit(name, value) {
    if (choice !== 'limited' || !events.has(name)) return;
    const fields = payload();
    if (name==='social_click' && networks.includes(value)) fields.proof_social=value;
    if (name==='service_view' && typeof value==='string' && /^(strategy|creative|content|production|performance|digital|technology|web|integrated|services_page)$/i.test(value)) fields.proof_service=value;
    if (name==='tool_print_click') {
      if (route!=='/resources/industrial-marketing-tools/' || !['return','plan','partner','agency','export','website','event'].includes(value)) return;
      fields.proof_tool=value;
    }
    if (send) send(name,fields);
    else if (queue.length < 30) queue.push([name,fields]);
  }
  window.PROOFTrack = emit;
  function start() {
    if (choice!=='limited'||frame) return;
    source=channel();
    // Keep Enhanced Measurement away from outbound links, contact forms and RFQ text.
    const el=document.createElement('iframe');
    frame=el;
    el.hidden=true; el.style.display='none'; el.title='PROOF analytics'; el.referrerPolicy='no-referrer';
    el.onload=()=>{
      if (frame!==el || choice!=='limited' || send) return;
      const win=el.contentWindow;
      if (!el.contentDocument || !win || win.location.pathname!=='/assets/proof-measure.html') return;
      win.dataLayer=[];
      function tag(){win.dataLayer.push(arguments);}
      tag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      tag('set','ads_data_redaction',true);
      tag('set','url_passthrough',false);
      tag('js',new Date());
      tag('config',id,{...payload(),send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,allow_enhanced_conversions:false,ignore_referrer:true});
      send=(name,params)=>tag('event',name,{...params,send_to:id});
      if(!pageCounted){
        pageCounted=true;
        send('page_view',payload());
        // Vercel records only a sanitized page view. No identification or event payload.
        win.vaq=[['beforeSend',event=>event.type==='pageview'&&choice==='limited'
          ? {type:'pageview',url:location.origin+path} : null]];
        const va=el.contentDocument.createElement('script');
        va.defer=true;va.referrerPolicy='no-referrer';
        va.src='/_vercel/insights/script.js';
        el.contentDocument.head.appendChild(va);
      }
      for (const args of queue) send(...args);
      queue=[];
      const script=el.contentDocument.createElement('script');
      script.async=true;script.referrerPolicy='no-referrer';
      script.src='https://www.googletagmanager.com/gtag/js?id='+id;
      el.contentDocument.head.appendChild(script);
    };
    el.src='/assets/proof-measure.html';
    document.body.appendChild(el);
    if(!pageCounted&&route==='/services/') emit('service_view','services_page');
    if(!pageCounted&&route==='/campaign-results/') emit('campaign_results_view');
  }
  const tr=(a,b)=>ar?a:b;
  function render(open) {
    const enabled=choice==='limited';
    banner.querySelector('p').textContent=enabled
      ?tr('بنستخدم أدوات قياس الزيارات والتفاعل من Google وVercel لتحسين الخدمة فقط، من غير كوكيز تحليلية.','We use Google and Vercel to measure visits and interactions solely to improve our service, without analytics cookies.')
      :tr('قياس الزيارات متوقف على الموقع ده.','Measurement is off on this site.');
    const toggle=banner.querySelector('[data-toggle]');
    toggle.textContent=enabled?tr('إيقاف القياس','Turn off'):tr('تشغيل بدون كوكيز','Enable without cookies');
    toggle.hidden=privacySignal();
    banner.hidden=!open;
    settings.hidden=open;
  }
  function choose(value,open=false) {
    choice=privacySignal()?'off':value;
    if(choice==='limited')start();
    else {frame?.remove();frame=null;send=null;queue=[];}
    render(open);
  }
  function init(){
    clear();
    banner=document.createElement('aside');banner.id='proof-consent-v48';banner.dir=ar?'rtl':'ltr';
    banner.setAttribute('aria-label',tr('قياس الزيارات','Measurement'));
    banner.innerHTML='<p></p><div><button type="button" data-toggle></button><button type="button" data-close>'+tr('إخفاء','Dismiss')+'</button></div>';
    settings=document.createElement('button');settings.type='button';settings.id='proof-consent-settings-v48';
    settings.textContent=tr('إعدادات القياس','Measurement settings');
    const style=document.createElement('style');
    style.textContent=`#proof-consent-v48{padding:10px 14px;width:min(460px,calc(100vw - 32px));border-radius:12px;background:#211528;color:#fff;box-shadow:0 3px 12px #0004}
      #proof-consent-v48 p{margin:0 0 5px;font:13px/1.6 Tahoma,Arial,sans-serif;color:#fff}
      #proof-consent-v48 div{display:flex;justify-content:flex-end;gap:10px}
      #proof-consent-v48 button{background:none;padding:4px 6px;min-height:32px;border:0;color:#ffadcd;text-decoration:underline}
      #proof-consent-v48 button[data-close]{color:#fff}
      #proof-consent-v48 button[hidden]{display:none!important}
      @media print{#proof-consent-v48,#proof-consent-settings-v48{display:none!important}}`;
    document.head.appendChild(style);
    const dismiss=()=>{
      try{sessionStorage.setItem(noticeKey,'hidden');}catch{}
      render(false);
    };
    settings.onclick=()=>{render(true);banner.querySelector('[data-close]').focus();};
    banner.querySelector('[data-close]').onclick=dismiss;
    banner.querySelector('[data-toggle]').onclick=()=>{
      const value=choice==='limited'?'off':'limited';
      try{localStorage.setItem(key,value);}catch{}
      choose(value,true);
    };
    document.body.append(banner,settings);
    let show=read()==='limited';
    try{if(sessionStorage.getItem(noticeKey)==='hidden')show=false;}catch{}
    choose(read(),show);
    window.addEventListener('storage',e=>{if(e.key===key||e.key===null)choose(read());});
    window.addEventListener('pageshow',e=>{if(e.persisted)choose(read());});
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
