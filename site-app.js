(()=>{
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const t=q('#nav-toggle'),n=q('#site-nav');
if(t&&n){t.addEventListener('click',()=>{const open=n.classList.toggle('open');t.setAttribute('aria-expanded',String(open))});n.addEventListener('click',e=>{if(e.target.closest('a')){n.classList.remove('open');t.setAttribute('aria-expanded','false')}})}
const y=q('#year');if(y)y.textContent=String(new Date().getFullYear());
const track=(action)=>{if(Array.isArray(window.dataLayer))window.dataLayer.push({event:'bell_harbor_action',action});};
qa('[data-track]').forEach(a=>a.addEventListener('click',()=>track(a.dataset.track)));
qa('form[data-preview]').forEach(f=>{f.addEventListener('submit',e=>{e.preventDefault()});f.querySelectorAll('a[href^="tel:"]').forEach(a=>a.addEventListener('click',()=>track(f.dataset.preview+'_call')))});
const date=q('#r-date');if(date){const d=new Date();date.min=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
qa('[data-view]').forEach(b=>b.addEventListener('click',()=>{qa('[data-view]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});const list=q('#event-list'),calPanel=q('#event-calendar');if(list)list.hidden=b.dataset.view!=='list';if(calPanel)calPanel.hidden=b.dataset.view!=='calendar'}));
const events=[];
const eventsByDate=events.reduce((m,e)=>{const k=e.date;(m[k]=m[k]||[]).push(e);return m},{});
const cal=q('#cal-grid');
if(cal){
  const d=new Date();
  d.setDate(1);
  const year=d.getFullYear(),month=d.getMonth();
  const title=q('#cal-title');
  if(title)title.textContent=d.toLocaleDateString('en-US',{month:'long',year:'numeric'});
  const daysInMonth=new Date(year,month+1,0).getDate();
  const pad=n=>String(n).padStart(2,'0');
  const isoFor=j=>year+'-'+pad(month+1)+'-'+pad(j);
  const labelFor=j=>new Date(year,month,j).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
  let out=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>'<span class="day">'+x+'</span>').join('');
  for(let i=0;i<d.getDay();i++)out+='<span></span>';
  for(let j=1;j<=daysInMonth;j++){
    const iso=isoFor(j);
    const has=eventsByDate[iso]&&eventsByDate[iso].length;
    const aria=labelFor(j)+(has?' Has an event.':'');
    out+='<button type="button" class="cal-date'+(has?' has-event':'')+'" data-date="'+iso+'" aria-pressed="false" aria-label="'+aria+'">'+j+'</button>';
  }
  const filled=7+d.getDay()+daysInMonth;
  const trail=(7-filled%7)%7;
  for(let i=0;i<trail;i++)out+='<span></span>';
  cal.innerHTML=out;
  const detail=q('#event-detail');
  const detailHeading=q('#event-detail-heading');
  const detailBody=q('#event-detail-body');
  const empty=q('#event-calendar-empty');
  const dates=qa('#cal-grid .cal-date');
  const showDetail=(btn,moveFocus)=>{
    dates.forEach(x=>{x.classList.toggle('active',x===btn);x.setAttribute('aria-pressed',String(x===btn))});
    const items=eventsByDate[btn.dataset.date]||[];
    const dayLabel=labelFor(Number(btn.textContent));
    if(empty)empty.hidden=true;
    if(detail)detail.hidden=false;
    if(detailHeading)detailHeading.textContent=dayLabel;
    if(detailBody){
      detailBody.textContent='';
      if(!items.length){
        const p=document.createElement('p');
        p.textContent='No upcoming events listed.';
        detailBody.appendChild(p);
      }else{
        items.forEach(item=>{
          const art=document.createElement('article');
          if(item.title){const h=document.createElement('h4');h.textContent=item.title;art.appendChild(h)}
          if(item.time){const tEl=document.createElement('p');tEl.textContent=item.time;art.appendChild(tEl)}
          if(item.detail){const p=document.createElement('p');p.textContent=item.detail;art.appendChild(p)}
          detailBody.appendChild(art);
        });
      }
    }
    if(moveFocus&&detailHeading)detailHeading.focus();
  };
  dates.forEach(btn=>btn.addEventListener('click',()=>showDetail(btn,true)));
  cal.addEventListener('keydown',e=>{
    const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};
    if(!(e.key in step)&&e.key!=='Home'&&e.key!=='End')return;
    const i=dates.indexOf(document.activeElement);
    if(i<0)return;
    e.preventDefault();
    let next=i;
    if(e.key==='Home')next=0;
    else if(e.key==='End')next=dates.length-1;
    else next=Math.max(0,Math.min(dates.length-1,i+step[e.key]));
    dates[next].focus();
  });
}
qa('[data-order]').forEach(b=>b.addEventListener('click',()=>{qa('[data-order]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));q('#order-status').textContent=(b.dataset.order==='pickup'?'Pick-up':'Delivery')+' selected.';track('order_'+b.dataset.order)}));
})();
