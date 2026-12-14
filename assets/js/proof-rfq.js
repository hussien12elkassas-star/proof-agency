(() => {
  'use strict';
  const panel=document.getElementById('rfq-actions');
  if (!panel || panel.dataset.ready) return;
  panel.dataset.ready='true';
  const ar=document.documentElement.lang==='ar';
  const inputs=[...document.querySelectorAll('main section label input')];
  const draft=panel.querySelector('textarea'), review=panel.querySelector('[data-review]');
  const status=panel.querySelector('[role=status]'), handoff=panel.querySelector('[data-open]');
  let started=false;
  function recordStart(){
    if(started)return;
    started=true;window.PROOFTrack?.('rfq_start');
  }
  for(const input of inputs)input.addEventListener('input',()=>{
    if(input.value.trim())recordStart();
    review.hidden=true;draft.value='';status.textContent='';
  });
  panel.querySelector('[data-prepare]').onclick=()=>{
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
    setTimeout(()=>{handoff.disabled=false;},1500);
  };
})();
