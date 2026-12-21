const districtSources=["https://thai.tourismthailand.org/Attraction/%E0%B9%80%E0%B8%82%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%AA%E0%B8%B5%E0%B8%A2%E0%B8%A7","https://www.lovethailand.org/travel/13-ratchaburi/35-%E0%B8%AA%E0%B8%B8%E0%B8%9E%E0%B8%A3%E0%B8%A3%E0%B8%93%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5/2185-%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B8%A1%E0%B8%B1%E0%B8%88%E0%B8%89%E0%B8%B2-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9B%E0%B9%88%E0%B8%B2%E0%B8%9E%E0%B8%A4%E0%B8%81%E0%B8%A9%E0%B9%8C.html","https://www.thailandtourismdirectory.go.th/th/attraction/4773","https://www.sangha14.org/index.php?id=639&url=temple","https://thai.tourismthailand.org/Attraction/%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%A3%E0%B8%A1%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%B2%E0%B8%99%E0%B8%B8%E0%B8%AA%E0%B8%A3%E0%B8%93%E0%B9%8C%E0%B8%94%E0%B8%AD%E0%B8%99%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C","https://thai.tourismthailand.org/attraction/%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%A2%E0%B8%9B%E0%B8%B5%E0%B8%AA%E0%B8%B2%E0%B8%A1%E0%B8%8A%E0%B8%B8%E0%B8%81"]
const districts=[
['ด่านช้าง','เขื่อนกระเสียว','อ่างเก็บน้ำและวิถีประมง',17,18],
['บางปลาม้า','วัดป่าพฤกษ์','อุทยานมัจฉาริมแม่น้ำท่าจีน',72,78],
['สองพี่น้อง','ตลาดบางลี่','วิถีตลาดสองฤดูริมคลอง',47,91],
['หนองหญ้าไซ','วัดสามัคคีธรรม','เรื่องราวการร่วมบริจาคที่ดินสร้างวัด',36,35],
['ดอนเจดีย์','พระบรมราชานุสรณ์ดอนเจดีย์','เจดีย์ยุทธหัตถี',40,51],
['สามชุก','ตลาดร้อยปีสามชุก','ตะกร้าหวายบ้านทุ่งแฝก',70,32],
['เดิมบางนางบวช','บ้านทุ่งก้านเหลือง','ผ้าทอลาวครั่ง',65,12,'local.html#cloth'],
['ศรีประจันต์','นาแห้ว','แห้วจีน',80,47,'local.html#water'],
['เมืองสุพรรณบุรี','นาเฮียใช้','แปลงสาธิตพันธุ์ข้าว',69,62,'learn.html#rice'],
['อู่ทอง','พิพิธภัณฑสถานแห่งชาติ อู่ทอง','ลูกปัดหินและเหรียญโรมัน',30,69,'learn.html#evidence']]
function make(tag,parent,html='',cls=''){
 const el=document.createElement(tag);el.className=cls;el.innerHTML=html;parent.append(el);return el
}
function action(parent,label,fn){let b=make('button',parent,label);b.onclick=fn;return b}
const main=find('main'),home=find('.hero'),pop=make('dialog',document.body,'<form method="dialog"><button aria-label="ปิด">×</button></form><section></section>','panel')
const pane=pop.lastChild
function openPanel(title){
 pane.innerHTML='<h2>'+title+'</h2>'
 if(!pop.open)pop.showModal()
 pop.scrollTop=0
}
const bar=make('div',document.body,'','tools')
find('header').after(bar)
let fav=[]
try{fav=JSON.parse(localStorage.smkFav||'[]');document.body.classList.toggle('night',localStorage.smkDark==='1')}catch{}
const catalog=districts.map(([n,p,t],i)=>[n+' · '+p,'index.html#zone'+i,t])
document.querySelectorAll('.topicGrid a, #nav>a').forEach(a=>catalog.push([a.innerText.trim(),a.getAttribute('href'),a.textContent]))
catalog.push(['ขนมสาลี่และตะกร้าหวาย','local.html','ใบเตย ของฝาก'],['เกียรติบัตรและแบบทดสอบ','#test','คะแนน'],['เกมจับคู่','#pairs','เล่น'],['แกลเลอรี','index.html#photos','รูปภาพ'])
function heart(parent,i){
 const b=action(parent,'',()=>{
 fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i]
 try{localStorage.smkFav=JSON.stringify(fav)}catch{}
 update()
 })
 function update(){b.textContent=fav.includes(i)?'♥ บันทึกแล้ว':'♡ บันทึก';b.setAttribute('aria-pressed',fav.includes(i))}
 update()
}
function search(saved){
 openPanel(saved?'รายการโปรด':'ค้นหาทั่วเว็บไซต์')
 const input=make('input',pane);input.placeholder='ลองค้นหา อู่ทอง หรือ ผ้าทอ'
 const out=make('div',pane)
 input.oninput=()=>{
 out.replaceChildren()
 catalog.forEach(([title,url,t],i)=>{
 if(saved&&!fav.includes(i)||!input.value.trim().split(/\s+/).every(w=>(title+t+(pageText[url]||'')).includes(w)))return
 let row=make('div',out,'','result'),a=make('a',row)
 a.href=url;a.textContent=title
 a.onclick=e=>{pop.close();if(url==='#test'||url==='#pairs'){e.preventDefault();url==='#test'?find('#quiz').click():pairs()}}
 heart(row,i)
 })
 if(!out.children.length)out.textContent=saved?'ยังไม่มีรายการที่ตรงกัน ลองบันทึกจากเมนูค้นหา':'ไม่พบข้อมูล ลองใช้คำสั้นลง'
 };input.oninput();input.focus()
}
action(bar,'⌕ ค้นหา',()=>search(false))
action(bar,'♥ รายการโปรด',()=>search(true))
make('a',bar,'แผนที่').href='index.html#atlas'
action(bar,'เกมจับคู่',pairs)
action(bar,'☾ เปลี่ยนโหมด',()=>{let on=document.body.classList.toggle('night');try{localStorage.smkDark=on?'1':'0'}catch{}})
const synth=window.speechSynthesis
function thaiVoices(){
 return (synth?.getVoices()||[]).filter(v=>/^th(?:[-_]|$)/i.test(v.lang))
}
const picker=make('select',bar,'','thaiPicker')
picker.setAttribute('aria-label','เลือกเสียงพากย์ภาษาไทย')
function refreshThai(){
 const voices=thaiVoices()
 let saved=picker.value
 try{saved=localStorage.smkVoice||saved}catch{}
 picker.replaceChildren()
 voices.forEach(v=>{
 const label=/เปรมวดี|Premwadee/i.test(v.name)?'เปรมวดี':/นิวัฒน์|Niwat/i.test(v.name)?'นิวัฒน์':v.name
 picker.add(new Option(label,v.voiceURI))
 })
 if(voices.some(v=>v.voiceURI===saved))picker.value=saved
 picker.hidden=voices.length<2
}
function thaiVoice(){
 const voices=thaiVoices()
 return voices.find(v=>v.voiceURI===picker.value)||voices[0]
}

let reading=0,active=false
refreshThai()
synth?.addEventListener('voiceschanged',refreshThai)
picker.onchange=()=>{
 try{localStorage.smkVoice=picker.value}catch{}
 if(active){read.click();read.click()}
}
const read=action(bar,'🔊 ฟังภาษาไทย',async()=>{
 if(!synth)return alert('เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง')
 const id=++reading
 function reset(){if(id===reading){active=false;read.textContent='🔊 ฟังภาษาไทย'}}
 if(active){synth.cancel();reset();return}
 active=true
 read.textContent='กำลังหาเสียงไทย…'
 let selected=thaiVoice()
 for(let n=0;!selected&&n<20;n++){
  await new Promise(resolve=>setTimeout(resolve,100))
  if(id!==reading)return
  selected=thaiVoice()
 }
 if(!selected){
  reset()
  openPanel('เปิดฟังเสียงไทย')
   make('div',pane,'เบราว์เซอร์นี้ไม่มีเสียงไทย กรุณาเปิดหน้านี้ด้วย Microsoft Edge แล้วกด “ฟังภาษาไทย” หากเปิดจากโฟลเดอร์เว็บไซต์ ให้ดับเบิลคลิก Thai-Voice.cmd')
   const url=make('input',pane);url.value=location.href;url.readOnly=true;url.onclick=()=>url.select()
   return
 }
 read.textContent='หยุดอ่าน'
 const chunks=[...document.querySelectorAll('article,.more,#detail')].flatMap(el=>el.innerText.split(/\n+/)).map(s=>s.trim()).filter(Boolean)
 function next(){
  if(id!==reading)return
  if(!chunks.length)return reset()
  const line=new SpeechSynthesisUtterance(chunks.shift())
  line.voice=selected
  line.lang=selected.lang.replace('_','-')
  line.rate=0.95
  line.onend=next
  line.onerror=e=>{
   if(id!==reading)return
   reset()
   if(!['canceled','interrupted'].includes(e.error))alert('เล่นเสียงภาษาไทยไม่ได้ กรุณาตรวจสอบเสียงภาษาไทยและการเชื่อมต่ออินเทอร์เน็ต')
  }
  synth.speak(line)
 }
 next()
})
window.addEventListener('pagehide',()=>{if(active){reading++;active=false;synth.cancel();read.textContent='🔊 ฟังภาษาไทย'}})
function pairs(){
 openPanel('จับคู่อำเภอกับของดี')
 let picked=null,count=0
 const ids=[0,5,6,7,8],status=make('div',pane,'เลือกอำเภอ แล้วเลือกของดีที่คู่กัน')
 const grid=make('div',pane,'','pairs'),left=make('div',grid),right=make('div',grid)
 ids.forEach(i=>action(left,districts[i][0],e=>{picked?.classList.remove('chosen');picked=e.currentTarget;picked.dataset.id=i;picked.classList.add('chosen')}))
 ids.slice().sort(()=>Math.random()-.5).forEach(i=>action(right,districts[i][2],e=>{
 if(!picked)return
 if(+picked.dataset.id!==i){status.textContent='ยังไม่ตรง ลองเลือกใหม่';return}
 picked.disabled=e.currentTarget.disabled=true;picked=null
 status.textContent='ถูกแล้ว '+(++count)+' / 5'
 if(count===5)action(pane,'ครบทุกคู่! เล่นอีกครั้ง',pairs)
 }))
}
function award(points){
 box.close();openPanel('เกียรติบัตรกิจกรรม')
 const name=make('input',pane);name.placeholder='ชื่อผู้รับเกียรติบัตร';name.maxLength= 50
 
 action(pane,'ดาวน์โหลด PNG',async()=>{
 if(!name.value.trim())return name.focus()
 await document.fonts.ready
 const c=document.createElement('canvas');c.width=1600;c.height=1100
 const g=c.getContext('2d')
 for(const [i,color] of ['#06483f','#dbab51','#fffbef'].entries()){g.fillStyle=color;g.fillRect(i*30,i*30,1600-i*60,1100-i*60)}
 g.textAlign='center'
 ;['✦   สุพรรณบุรี   ✦','เกียรติบัตรกิจกรรม','มอบให้แก่',name.value.trim(),'ผ่านแบบทดสอบแหล่งเรียนรู้และของดีท้องถิ่นจังหวัดสุพรรณบุรี','ด้วยคะแนน '+points+' / 10','วันที่ '+new Date().toLocaleDateString('th-TH',{dateStyle:'long'}),'ออกอัตโนมัติโดยเว็บไซต์โครงงานนักเรียน โรงเรียนวัดสามัคคีธรรม'].forEach((v,i)=>{
 g.font='600 '+[48,92,40,78,45,56,36,30][i]+'px k';g.fillStyle=[0,3].includes(i)?'#a36e18':'#06483f';g.fillText(v,800,[170,310,415,540,675,775,890,980][i],1380)
 })
 const a=document.createElement('a');a.download='Suphan-certificate.png';a.href=c.toDataURL();a.click()
 })
}
if(home){
 let slide=0,play=!matchMedia('(prefers-reduced-motion:reduce)').matches
 const controls=make('section',home,'','slides')
 function change(n){
 slide=(n+3)%3
 home.dataset.slide=slide
 home.querySelector('p').innerHTML=['ออกสำรวจแหล่งเรียนรู้และของดีท้องถิ่น<br>สัมผัสเสน่ห์เมืองสุพรรณผ่านเรื่องราวใกล้ตัว','จากต้นกล้าถึงรวงข้าว<br>เรียนรู้วิถีชาวนาที่นาเฮียใช้','ย้อนรอยเมืองโบราณอู่ทอง<br>ตามหาหลักฐานจากเส้นทางการค้า'][slide]
 home.querySelector('a').href=['learn.html','learn.html#rice','learn.html#evidence'][slide]
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)home.animate([{transform:'perspective(1200px) rotateY(-4deg) scale(.96)',opacity:.68},{transform:'none',opacity:1}],650)
 }
 action(controls,'‹',()=>change(slide-1)).ariaLabel='ภาพก่อนหน้า'
 action(controls,play?'หยุด':'เล่น',e=>{play=!play;e.target.textContent=play?'หยุด':'เล่น'})
 action(controls,'›',()=>change(slide+1)).ariaLabel='ภาพถัดไป'
 setInterval(()=>{if(play&&!document.hidden&&!find('dialog[open]')&&!home.matches(':focus-within'))change(slide+1)},6500)
 const hub=make('section',main,'<div class="guide"><img src="guide.png" alt="น้องสุพรรณ"><div><h2>น้องสุพรรณพาเที่ยว</h2>แตะชื่ออำเภอบนแผนที่ แล้วลองเล่นเกมจับคู่กันครับ<br>ทำแบบทดสอบได้ 8 จาก 10 คะแนน รับเกียรติบัตรได้เลย<div class="actions"></div></div></div><div class="counts"></div><h2>แผนที่เรียนรู้สุพรรณบุรี</h2><small>แผนผังแสดงตำแหน่งโดยประมาณ ไม่แสดงแนวเขตจริง</small><div class="mapGrid"><div class="land"></div><div id="detail"></div></div><h2 id="photos">แกลเลอรีวิถีสุพรรณ</h2><div class="photos"></div>','hub')
 hub.id='atlas';home.after(hub);main.append(find('.shortcuts'))
 action(find('.actions'),'เล่นเกมจับคู่',pairs);action(find('.actions'),'รับคำท้า',()=>find('#quiz').click())
 ;[[10,'อำเภอ'],[8,'หัวข้อเรียนรู้'],[6,'แหล่งค้นคว้า']].forEach(([n,t])=>make('div',find('.counts'),'<strong data-n="'+n+'">'+n+'</strong> '+t))
 function select(i){
 const [n,p,t,x,y,url]=districts[i]
 const d=find('#detail');d.innerHTML='<small>สุพรรณบุรี　/　'+(i+1)+' จาก 10</small><h2>อำเภอ'+n+'</h2><h3>'+p+'</h3>'+t+'<br>'
 const a=make('a',d,'อ่านเพิ่มเติม ↗');a.href=url||districtSources[i];if(!url){a.target='_blank';a.rel='noopener'}
 heart(d,i)
 document.querySelectorAll('.land button').forEach((b,j)=>b.classList.toggle('chosen',j===i))
 }
 districts.forEach(([n,p,t,x,y],i)=>{const b=action(find('.land'),n,()=>select(i));b.style.cssText='left:'+x+'%;top:'+y+'%'})
 function route(){let m=location.hash.match(/^#zone([0-9])$/);if(m){select(+m[1]);find('#detail').scrollIntoView({block:'center'})}}
 select(8);route();addEventListener('hashchange',route)
 ;['ทุ่งข้าวสีทองก่อนฤดูเก็บเกี่ยว','ผืนน้ำและแนวเขาเหนืออ่างเก็บน้ำ','บ้านไม้และการค้าริมน้ำ','เส้นด้ายบนกี่ทอผ้า'].forEach((cap,i)=>{
 const pic='<img alt="'+cap+'" src="d672'+['00','01','10','11'][i]+'.jpg">'
 action(find('.photos'),pic+cap,()=>{openPanel(cap);make('div',pane,pic+'ภาพจำลองเพื่อการเรียนรู้')})
 })
}
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 observer.unobserve(target)
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
 target.animate([{opacity:.2,transform:'translateY(20px)'},{opacity:1,transform:'none'}],550)
 target.querySelectorAll('[data-n]').forEach(el=>{let n=0;let timer=setInterval(()=>{el.textContent=++n;if(n>=+el.dataset.n)clearInterval(timer)},90)})
}))
document.querySelectorAll('.more section,.counts,.guide,.photos,.mapGrid').forEach(el=>observer.observe(el))




