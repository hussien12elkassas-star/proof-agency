(()=>{
'use strict';
const modal=document.getElementById('proof-project-modal');if(!modal)return;
const form=modal.querySelector('form'),status=modal.querySelector('#proof-project-status');let previouslyFocused=null;
const ar=()=>document.documentElement.lang==='ar';
const strings={en:{eyebrow:'PROOF · LET’S BUILD WHAT’S NEXT',title:'Start a Project.',intro:'Tell us a little about your brand and what you want to achieve.',name:'Your name *',email:'Work email *',company:'Company / Brand *',company_type:'Company type *',goal:'Main goal (optional)',phone:'Phone / WhatsApp',service:'Service you need *',details:'Tell us about your project (optional)',copy:'Submit Project Request ↗',save:'Save as TXT'},ar:{eyebrow:'PROOF · لنبني ما هو قادم',title:'ابدأ مشروعك.',intro:'شاركنا تفاصيل علامتك التجارية وما تريد تحقيقه.',name:'الاسم *',email:'البريد الإلكتروني للعمل *',company:'الشركة / العلامة التجارية *',company_type:'نوع النشاط *',goal:'الهدف الأساسي (اختياري)',phone:'رقم الهاتف / واتساب',service:'الخدمة المطلوبة *',details:'تفاصيل مشروعك (اختياري)',copy:'إرسال طلب المشروع ↗',save:'حفظ TXT'}};
function localize(){const notice=form.querySelector('.proof-project-form-notice span');if(notice)notice.textContent=ar()?'سنستخدم بياناتك للرد على طلب مشروعك. يمكنك أيضًا مراسلتنا مباشرة: ':'We use your details to respond to your project inquiry. You can also email us directly: ';const txt=strings[ar()?'ar':'en'];modal.querySelectorAll('[data-project-l10n]').forEach(x=>x.textContent=txt[x.dataset.projectL10n]);form.querySelectorAll('select option[data-en][data-ar]').forEach(o=>o.textContent=ar()?o.dataset.ar:o.dataset.en);modal.querySelector('textarea').placeholder=ar()?'الأهداف ونطاق العمل والموعد المتوقع...':'Goals, scope, timeline and anything we should know...';modal.querySelector('select[name=service] option:first-child').textContent=ar()?'اختر الخدمة':'Select a service';}
function v42LocalizeOptions(){const values={service:['','الأداء والنمو','الإبداع والهوية','الإنتاج والفيديو','شراكة متكاملة','لم أقرر بعد']};Object.entries(values).forEach(([name,labels])=>{[...form.elements[name].options].forEach((o,i)=>{if(!i)return;if(!o.dataset.v42En){o.dataset.v42En=o.textContent;o.value=o.textContent}o.textContent=ar()?labels[i]:o.dataset.v42En})});}function open(){previouslyFocused=document.activeElement;localize();v42LocalizeOptions();modal.hidden=false;window.PROOFTrack?.("project_form_open");document.body.classList.add('proof-project-open');if(matchMedia('(max-width:700px)').matches){modal.querySelector('.proof-project-dialog').scrollTop=0;modal.querySelector('#proof-project-x').focus({preventScroll:true})}else modal.querySelector('input[name=name]').focus()}
function close(){modal.hidden=true;document.body.classList.remove('proof-project-open');previouslyFocused?.focus()}
window.PROOFOpenProjectForm=open;
document.getElementById('proof-project-x').addEventListener('click',close);
modal.addEventListener('click',e=>{if(e.target===modal)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden){e.stopPropagation();close()}});
form.noValidate=true;
function validateField(el){const l=el.closest('label');if(!l)return true;let msg=l.querySelector('.proof-v42-error');if(!msg){msg=document.createElement('span');msg.className='proof-v42-error';msg.id='v42-error-'+el.name;msg.hidden=true;l.append(msg);el.setAttribute('aria-describedby',msg.id)}const invalid=!el.validity.valid||(el.required&&!el.value.trim());let text='';if(invalid){if(el.validity.typeMismatch)text=ar()?'أدخل بريدًا إلكترونيًا صحيحًا.':'Enter a valid email address.';else text=ar()?'هذا الحقل مطلوب.':'This field is required.'}msg.textContent=text;msg.hidden=!invalid;el.setAttribute('aria-invalid',String(invalid));return !invalid}
form.querySelectorAll('input,select,textarea').forEach(el=>{el.addEventListener('input',()=>{if(el.hasAttribute('aria-invalid'))validateField(el)});el.addEventListener('change',()=>{if(el.hasAttribute('aria-invalid'))validateField(el)});el.addEventListener('focus',()=>{if(matchMedia('(max-width:700px)').matches)setTimeout(()=>el.scrollIntoView({block:'nearest',inline:'nearest'}),250)})});
// Public form identifier only. Never place an email password or API secret here.
const FORM_ENDPOINT = 'https://formspree.io/f/xeagbvjg'; // Public submission endpoint.
const submit=form.querySelector('[type=submit]');let pending=false;
const say=(en,arabic)=>{status.textContent=ar()?arabic:en};
form.addEventListener('submit',async e=>{
 e.preventDefault();if(pending)return;
 const invalid=[...form.querySelectorAll('input,select,textarea')].filter(el=>!validateField(el));if(invalid.length){invalid[0].focus();return}
 if(!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(FORM_ENDPOINT)){say('Online submission is not yet enabled. Please email Proof.eg1@gmail.com directly. Your request has not been sent.','الإرسال الإلكتروني لم يُفعّل بعد. راسلنا مباشرة على Proof.eg1@gmail.com. لم يُرسل طلبك.');return;}
 const data=new FormData(form);data.set('page',location.pathname);data.set('language',ar()?'ar':'en');
 pending=true;submit.disabled=true;form.setAttribute('aria-busy','true');say('Sending your request…','جارٍ إرسال طلبك…');
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),20000);
 try{const response=await fetch(FORM_ENDPOINT,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});const result=await response.json().catch(()=>null);
 if(response.status===429){say('Too many requests. Please try again later or email us directly.','تم إرسال طلبات كثيرة. حاول لاحقًا أو راسلنا مباشرة.');return;}
 if(!response.ok||!result||result.ok!==true){throw new Error('Not accepted')}
 window.PROOFTrack?.("generate_lead");form.reset();form.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));form.querySelectorAll('.proof-v42-error').forEach(el=>el.hidden=true);say('Thank you. Your project request has been received. Our team will review it and get in touch.','شكرًا لك، تم استلام طلب مشروعك. سيراجعه فريقنا ويتواصل معك.');
 }catch(err){say('We could not confirm receipt. Your details are still here. Please try again or email us directly.','تعذر تأكيد الاستلام. بياناتك ما زالت موجودة. حاول مرة أخرى أو راسلنا مباشرة.');}
 finally{clearTimeout(timeout);pending=false;submit.disabled=false;form.removeAttribute('aria-busy')}
});
// All native Start a Project buttons call this form using their existing handler.
document.addEventListener('click',e=>{const b=e.target.closest('[data-project-open]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();if(window.parent!==window){window.parent.postMessage({type:'proof-project-open'},'*')}else open()},{capture:true});
window.addEventListener('message',e=>{if(e.data?.type==='proof-project-open')open()});
// Insights is now the linked V12 Blog page (routed through #insights).
// Smooth scroll to the real case-studies section, staying within Campaign Results.
document.addEventListener('click',e=>{const a=e.target.closest('a[data-results-scroll]');if(!a)return;e.preventDefault();e.stopImmediatePropagation();document.getElementById('case-studies')?.scrollIntoView({behavior:'smooth',block:'start'})},{capture:true});
})();