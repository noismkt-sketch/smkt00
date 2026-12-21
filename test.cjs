const fs=require('fs'),path=require('path'),cp=require('child_process')
const tmp=path.resolve('new-test.html')
fs.writeFileSync(tmp,`<body><script>
for(let w of [360,1366]){
let f=document.createElement('iframe');f.width=w;f.height=800;f.src='index.html'
f.onload=()=>{try{let d=f.contentDocument,q=s=>d.querySelector(s),c=s=>q(s).click()
q('#arrival').close()
document.title+=w+' width '+d.body.scrollWidth
c('.land button');c('.tools button');c('.result button');q('.panel').close()
c('.photos button');q('.panel').close()
c('.actions button');for(let b of q('.pairs').firstChild.children){b.click();for(let a of q('.pairs').lastChild.children){if(!b.disabled)a.click()}}document.title+=q('.panel section').innerText.includes('ครบทุกคู่');q('.panel').close()
c('#quiz')
for(let i of [0,1,0,1,0,1,0,1,0,1]){q('#game').querySelectorAll('button')[i].click();c('#game button')}
document.title+=q('#game').innerText;c('#game button');document.title+=q('.panel h2').innerText;f.contentWindow.HTMLAnchorElement.prototype.click=function(){document.title+=' PNG '+this.href.startsWith('data:image/png')};q('.panel input').value='ตัวอย่าง';c('.panel section button')
}catch(e){document.title+=e.message}}
document.body.append(f)}
</script>`)
try{let r=cp.execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless','--disable-gpu','--allow-file-access-from-files','--user-data-dir='+process.env.TEMP+'/smkt-menu-test-93','--virtual-time-budget=4500','--dump-dom',require('url').pathToFileURL(tmp).href],{encoding:'utf8',timeout:20000,stdio:['ignore','pipe','ignore']});console.log(r.match(/<title>([\s\S]*?)<\/title>/)?.[1])}finally{fs.unlinkSync(tmp)}

