(() => {
  const ar=document.documentElement.lang==='ar';
  const say=(a,b)=>ar?a:b;
  const fmt=new Intl.NumberFormat(ar?'ar-EG':'en',{maximumFractionDigits:2});
  const sheets=document.querySelectorAll('.worksheet');
  for(const sheet of sheets){
    const output=sheet.querySelector('output'), fields=[...sheet.querySelectorAll('input')];
    function update(){
      if(!output)return;
      if(sheet.id!=='return'){
        const n=fields.filter(f=>f.checked).length;
        output.textContent=say('بنود اتراجعت من إجمالي '+fields.length+' • '+n,n+' of '+fields.length+' checks complete');
        return;
      }
      const [cost,sales,direct,count]=fields.map(f=>f.valueAsNumber);
      if(!fields.every(f=>f.validity.valid&&Number.isFinite(f.valueAsNumber)&&f.valueAsNumber<=Number.MAX_SAFE_INTEGER)||!(cost>0)){
        output.textContent=say('املأ الخانات بأرقام غير سالبة. التكلفة أكبر من صفر وعدد الطلبات صحيح.','Use non-negative amounts, positive spend and a whole number of accepted enquiries.');return;
      }
      const pct=((sales-direct-cost)/cost)*100;
      output.textContent=say('عائد التسويق ','Marketing return ')+fmt.format(pct)+'% · '+say('تكلفة الطلب المقبول ','Cost per accepted enquiry ')+(count>0?fmt.format(cost/count):say('غير متاحة','unavailable'));
    }
    sheet.addEventListener('input',update);update();
    sheet.querySelector('.paper').addEventListener('click',()=>{
      window.PROOFTrack?.('tool_print_click',sheet.id);
      document.body.classList.add('printing');sheet.classList.add('selected-sheet');
      for(const f of sheet.querySelectorAll('textarea,input[type=number]')){
        const p=document.createElement('div');p.className='printed';p.textContent=f.value||'_____________________';f.after(p);
      }
      try{window.print()}finally{
        sheet.querySelectorAll('.printed').forEach(el=>el.remove());sheet.classList.remove('selected-sheet');document.body.classList.remove('printing');
      }
    });
  }
})();
