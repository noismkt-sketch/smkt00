;(()=>{
 const panel=document.getElementById('arrival')
 if(!panel?.showModal||matchMedia('(prefers-reduced-motion: reduce)').matches||location.hash)return
 const close=()=>{if(panel.open)panel.close()}
 const fallback=setTimeout(close,3500)
 panel.addEventListener('close',()=>clearTimeout(fallback))
 panel.querySelector('button').onclick=close
 window.addEventListener('pagehide',close,{once:true})
 panel.showModal()
 const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms))
 const ready=new Promise(resolve=>window.addEventListener('load',resolve,{once:true}))
 Promise.all([ready,delay(1550)]).then(async()=>{
  if(!panel.open)return
  panel.querySelector('small').textContent='พร้อมออกสำรวจ'
  panel.classList.add('ready')
  await delay(230)
  panel.classList.add('leaving')
  await delay(390)
  close()
 })
})()
