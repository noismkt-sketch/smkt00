;(async()=>{
 const panel=document.createElement('section')
 panel.className='visits'
 panel.innerHTML='<div><div class="vhead"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><h2>สถิติการเข้าชม</h2></div><small role="status">กำลังอ่านยอดเปิดหน้าแรก…</small><div class="metrics"></div></div><div class="week"><strong>ยอดเปิดหน้าแรกย้อนหลัง 7 วัน</strong><div class="bars"></div></div>'
 document.querySelector('main').append(panel)
 let data,scope='รวมทุกเบราว์เซอร์ผ่านเซิร์ฟเวอร์นี้'
 if(location.protocol.startsWith('http'))try{
 const r=await fetch('/api/views',{method:'POST',headers:{'X-Suphan':'home'},signal:AbortSignal.timeout(4000)})
 if(r.ok&&r.headers.get('content-type')?.includes('application/json'))data=await r.json()
 }catch{}
 if(!data){
 scope='เฉพาะเบราว์เซอร์นี้'
 try{
 const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Bangkok'}).format(new Date())
 data=JSON.parse(localStorage.getItem('smkt.visits.v1')||'{"total":0,"days":{}}')
 data.day=day;data.total++;data.days[day]=(data.days[day]||0)+1
 localStorage.setItem('smkt.visits.v1',JSON.stringify(data))
 }catch{panel.textContent='ไม่สามารถบันทึกยอดเข้าชมได้ในเบราว์เซอร์นี้';return}
 }
 panel.querySelector('small').textContent=scope+' · นับทุกครั้งที่โหลดหน้าแรก รวมการรีเฟรช'
 const week=Array.from({length:7},(_,i)=>{
 const day=new Date(Date.parse(data.day+'T00:00:00Z')-(6-i)*86400000)
 return [day.toLocaleDateString('th-TH',{day:'numeric',month:'short',timeZone:'UTC'}),data.days[day.toISOString().slice(0,10)]||0]
 })
 const peak=Math.max(1,...week.map(d=>d[1]))
 const fmt=n=>n.toLocaleString('th-TH')
 panel.querySelector('.metrics').innerHTML=[[data.total,'สะสม'],[week[6][1],'วันนี้'],[week.reduce((s,d)=>s+d[1],0),'7 วันล่าสุด']].map(([n,t])=>'<div><strong>'+fmt(n)+'</strong>'+t+'</div>').join('')
 panel.querySelector('.bars').innerHTML=week.map(([day,n],i)=>'<div><span>'+fmt(n)+'</span><i style="height:'+n/peak*46+'px"></i>'+(i===6?'วันนี้':day)+'</div>').join('')
 const reveal=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){panel.classList.add('visible');reveal.disconnect()}})
 reveal.observe(panel)
})()

