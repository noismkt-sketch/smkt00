const find=s=>document.querySelector(s),box=find('dialog[aria-label="ท้าทายความรู้"]'),area=find('#game')
const nav=find('#nav'),menu=find('#menu'),discover=find('#discover'),topics=find('#topics')
function showTopics(open){
 topics.hidden=!open
 discover.setAttribute('aria-expanded',String(open))
}
function showMenu(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
 if(!open)showTopics(false)
}
menu.onclick=()=>{const open=!nav.classList.contains('open');showMenu(open);if(open)nav.querySelector('a').focus()}
discover.onclick=()=>showTopics(topics.hidden)
find('#surprise').onclick=()=>{
 const links=topics.querySelectorAll('a')
 links[Math.floor(Math.random()*links.length)].click()
}
document.addEventListener('click',e=>{
 if(!e.target.closest('.discovery'))showTopics(false)
 if(e.target.closest('a')||!e.target.closest('#nav,#menu'))showMenu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 if(!topics.hidden){showTopics(false);discover.focus()}
 else if(nav.classList.contains('open')){showMenu(false);menu.focus()}
})
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.discovery'))showTopics(false)
 if(!e.target.closest('#nav,#menu'))showMenu(false)
})
matchMedia('(max-width:1150px)').addEventListener('change',()=>showMenu(false))
const questions=[['เมืองใดเคยเป็นเมืองท่าค้าขายทางไกล?','อู่ทอง','สามชุก',0],['ของฝากชนิดใดมีเนื้อนุ่มละเอียด?','ตะกร้าหวาย','ขนมสาลี่',1],['ช่างบ้านทุ่งแฝกใช้อะไรแทนไม้ไผ่?','หวาย','ดินเหนียว',0]]
questions.push(
 ['แปลงสาธิตที่นาเฮียใช้แสดงข้าวกี่ช่วงอายุ','2 ช่วง','4 ช่วง',1],
 ['นักเล่นเพลงเรือพบกันที่ท่าน้ำหน้าวัดใด','วัดประตูสาร','วัดป่าเลไลยก์',0],
 ['พ่อเพลงใช้สิ่งใดกำกับจังหวะในเรื่องที่อ่าน','กลองยาว','ฉิ่ง',1],
 ['ชั้นดินแน่นช่วยชาวนาแห้วอย่างไร','หัวแห้วแผ่ตามชั้นดิน เก็บได้สะดวก','ทำให้หัวแห้วลอยขึ้นเหนือน้ำ',0],
 ['กลุ่มทอผ้าบ้านทุ่งก้านเหลืองอยู่ในอำเภอใด','สามชุก','เดิมบางนางบวช',1],
 ['ชุมชนรักษาลวดลายผ้าเก่าไว้ได้อย่างไร','ฝึกทอตามผ้าต้นแบบ','ขายผ้าเก่าให้หมด',0],
 ['ข้อใดสรุปได้จากการพบเหรียญโรมันที่อู่ทอง','ชาวโรมันทุกคนเคยมาที่นี่','เหรียญเดินทางมาถึงอู่ทอง',1]
)
let score
function show(i){
 const q=questions[i]
 area.innerHTML=q?'<small>ข้อ '+(i+1)+' / '+questions.length+'</small><h2>'+q[0]+'</h2>':'<h2>ได้ '+score+' จาก '+questions.length+' คะแนน</h2>'
 function add(label,action){
 const button=document.createElement('button')
 button.textContent=label
 button.onclick=action
 area.append(button)
 }
 if(!q&&score>=8)add('รับเกียรติบัตร',()=>award(score))
 if(!q)return add('เล่นอีกครั้ง',start)
 q.slice(1,3).forEach((answer,n)=>add(answer,()=>{
 const right=n===q[3]
 if(right)score++
 area.textContent=right?'ถูกต้อง!':'คำตอบที่ถูกคือ '+q[q[3]+1]
 add(i===questions.length-1?'ดูคะแนน':'ข้อต่อไป',()=>show(i+1))
 }))
}
function start(){score=0;show(0)}
find('#quiz').onclick=()=>{start();box.showModal()}


const library=find('#library')
document.querySelectorAll('.openLib').forEach(trigger=>{
 trigger.onclick=()=>{
  if(nav.contains(trigger)&&nav.classList.contains('open'))menu.focus()
  showMenu(false)
  library.showModal()
 }
})
library.onclick=e=>{
 const r=library.getBoundingClientRect()
 if(e.target===library&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))library.close()
}
find('.playQuiz')?.addEventListener('click',()=>{start();box.showModal()})
const welcome=find('.welcome')
if(welcome){
 const toggle=welcome.querySelector('button')
 toggle.onclick=()=>{
  const paused=welcome.classList.toggle('paused')
  toggle.title=paused?'เล่นข้อความวิ่งต่อ':'หยุดข้อความวิ่ง'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.querySelector('path').setAttribute('d',paused?'M7 5L18 12L7 19Z':'M8 6V18M16 6V18')
 }
}


