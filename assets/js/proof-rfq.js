(() => {
  'use strict';
  const panel=document.getElementById('rfq-actions');
  if (!panel || panel.dataset.ready) return;
  panel.dataset.ready='true';
  const ar=document.documentElement.lang==='ar';
  const inputs=[...document.querySelectorAll('main section > label input')];
  const draft=panel.querySelector('textarea'), review=panel.querySelector('[data-review]');
  const status=panel.querySelector('#rfq-note'), handoff=panel.querySelector('[data-open]');
  const form=document.getElementById('rfq-direct');
  const submit=form.querySelector('button'), email=form.querySelector('[type=email]');
  const agreed=form.querySelector('[type=checkbox]'), result=form.querySelector('[role=status]');
  const prepare=panel.querySelector('[data-prepare]');
  let started=false,pending=false,accepted=false;
  function resetReview(){
    handoff.disabled=false;agreed.checked=false;accepted=false;submit.disabled=false;result.textContent='';
  }
  draft.addEventListener('input',resetReview);
  email.addEventListener('input',resetReview);
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(pending || accepted || !form.reportValidity() || !agreed.checked)return;
    const details=draft.value.trim();
    if(details.length<15 || details.length>1300 || [2,5,8].some(i=>!inputs[i].value.trim())){
      result.textContent=ar?'راجع الصنف والكمية والموعد واكتب تفاصيل الرسالة.':'Review the item, quantity, date and message.';
      draft.focus();return;
    }
    const data=new FormData();
    data.set('email',email.value.trim());data.set('details',details);
    data.set('service','Factory RFQ assistance');data.set('language',ar?'ar':'en');
    data.set('page',ar?'/ar/resources/rfq/':'/resources/rfq/');
    data.set('site',location.hostname);data.set('contact_consent','yes');
    data.set('_subject','PROOF | Factory RFQ assistance');
    pending=true;form.setAttribute('aria-busy','true');
    for(const field of [...inputs,prepare,draft,email,agreed,submit,handoff])field.disabled=true;
    result.textContent=ar?'جاري إرسال الطلب…':'Sending your request…';
    const control=new AbortController(),timer=setTimeout(()=>control.abort(),20000);
    try {
      const response=await fetch('https://formspree.io/f/xeagbvjg',{method:'POST',body:data,headers:{Accept:'application/json'},credentials:'omit',referrerPolicy:'origin',signal:control.signal});
      if(response.status===429){
        result.textContent=ar?'عدد المحاولات كبير. جرّب لاحقًا أو استخدم واتساب.':'Too many requests. Try later or use WhatsApp.';
        return;
      }
      if(!response.ok || (await response.json())?.ok!==true)throw Error('No confirmation');
      accepted=true;
      result.textContent=ar?'نظام بروف استلم طلبك. مش محتاج تبعت نفس الطلب على واتساب.':'PROOF’s form system accepted your request. No need to resend it via WhatsApp.';
      window.PROOFTrack?.('rfq_submitted');
    }catch{
      result.textContent=ar?'ماقدرناش نأكد الاستلام. راجع اتصالك أو تواصل مع بروف على واتساب.':'Receipt was not confirmed. Check your connection or contact PROOF on WhatsApp.';
    }finally{
      clearTimeout(timer);pending=false;form.removeAttribute('aria-busy');
      for(const field of [...inputs,prepare,draft,email,agreed])field.disabled=false;
      submit.disabled=accepted;handoff.disabled=accepted;
    }
  });
  function recordStart(){
    if(started)return;
    started=true;window.PROOFTrack?.('rfq_start');
  }
  for(const input of inputs)input.addEventListener('input',()=>{
    if(input.value.trim())recordStart();
    resetReview();handoff.disabled=false;review.hidden=true;draft.value='';status.textContent='';
  });
  panel.querySelector('[data-prepare]').onclick=()=>{
    if(!review.hidden){draft.focus();return;}
    const empty=[2,5,8].find(i=>!inputs[i].value.trim());
    if(empty!==undefined){
      status.textContent=ar?'اكتب الصنف والكمية وتاريخ التسليم قبل تجهيز الرسالة.':'Complete the item, quantity and delivery date to prepare your message.';
      inputs[empty].focus();return;
    }
    recordStart();
    const lines=[ar?'مرحبًا بروف، محتاج مساعدة في تجهيز طلب عرض سعر لمصنعي.':'Hello PROOF, I need help preparing a factory RFQ.'];
    for(const field of inputs){
      if(field.value.trim())lines.push(field.parentElement.textContent.trim().split(' / ')[0]+': '+field.value.trim());
    }
    draft.value=lines.join('\n');
    status.textContent='';review.hidden=false;draft.focus();
  };
  handoff.onclick=()=>{
    const text=draft.value.trim();
    if(!text){draft.focus();return;}
    const url=new URL('https://wa.me/201550826700');
    url.searchParams.set('text',text);
    handoff.disabled=true;
    window.PROOFTrack?.('whatsapp_click');
    window.open(url.href,'_blank','noopener,noreferrer');
    status.textContent=ar?'كمّل الإرسال في واتساب. لو ما فتحش، انسخ النص وراسل بروف على ‎+20 15 50826700.':'Finish sending in WhatsApp. If it did not open, copy the draft and contact PROOF at +20 15 50826700.';
    setTimeout(()=>{if(!pending&&!accepted)handoff.disabled=false;},1500);
  };
})();
