const fs=require('fs')
const pages=['index','learn','local','team','sources']
const names=['หน้าแรก','แหล่งเรียนรู้','ของดีท้องถิ่น','ผู้จัดทำ','แหล่งอ้างอิง']
const icons=['M3 10L12 3 21 10V21H15V14H9V21H3Z','M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20','M3 10H21L18 21H6ZM7 10L10 4M17 10L14 4M10 14V17M14 14V17','M15 21V19A6 6 0 0 0 3 19V21M13 7A4 4 0 1 1 5 7A4 4 0 1 1 13 7M17 4Q23 7 17 11M18 14Q22 15 22 21','M6 2H14L20 8V22H4V2ZM14 2V8H20M8 12H16M8 16H14','M12 22S3 14 3 10A9 9 0 1 1 21 10Q21 14 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10','M2 12H21M14 5L21 12 14 19','M8 3H16V10A4 4 0 0 1 8 10ZM8 5H3Q3 12 8 11M16 5H21Q21 12 16 11M12 14V20M7 21H17','M3 5H21M3 12H21M3 19H21']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'
const link=i=>pages[i]+'.html'
const contact='<a href="tel:0871717062">087-1717062</a> &nbsp; · &nbsp; <a href="mailto:Smkt@gmail.com">Smkt@gmail.com</a>'
const content=['',
'<h2>พิพิธภัณฑสถานแห่งชาติ อู่ทอง</h2>ลูกปัดเม็ดเล็กบอกเรื่องราวของเมืองใหญ่ได้อย่างไร? ในห้องบรรพชนคนอู่ทอง ลองมองหาลูกปัดหินจากอินเดียและเหรียญโรมัน สิ่งของเหล่านี้ช่วยให้นักโบราณคดีเข้าใจว่าเมื่อราว 2,000 ปีก่อน อู่ทองเป็นเมืองท่าที่เชื่อมโยงกับการค้าทางไกล<h2>เมืองโบราณอู่ทอง</h2>ชุมชนเกษตรกรรมที่นี่มีร่องรอยย้อนกลับไปราว 3,000 ปี ต่อมาเมื่อพุทธศาสนาแพร่เข้ามา เมืองค่อย ๆ พัฒนาเข้าสู่วัฒนธรรมทวารวดี<aside>ลองวาดเส้นเวลา แล้ววางภาพชาวนา เรือสินค้า และเจดีย์ตามลำดับเรื่องราวของเมือง</aside>',
'<h2>ขนมสาลี่สุพรรณ</h2>ของฝากเนื้อนุ่มละเอียดที่หลายคนจำได้จากกลิ่นใบเตย ลองบิขนมออกครึ่งหนึ่งแล้วสังเกตโพรงอากาศเล็ก ๆ ในเนื้อขนม จากนั้นลองบรรยายความนุ่มและกลิ่นให้เพื่อนฟังโดยไม่บอกชื่อขนม<h2>ตะกร้าหวายบ้านทุ่งแฝก</h2>ที่ตำบลวังลึก อำเภอสามชุก ชาวบ้านรวมกลุ่มฝึกจักสานในปี พ.ศ. 2541 เมื่อไม้ไผ่หาได้ยากขึ้น ช่างจึงหันมาใช้หวายเป็นหลัก เกิดเป็นงานฝีมือที่สะท้อนการปรับตัวของชุมชน<aside>ลองใช้กระดาษสองสีสานสลับบนและล่าง แล้วเปรียบเทียบลายที่ได้กับก้นตะกร้า</aside>',
'<h2>โรงเรียนวัดสามัคคีธรรม</h2>เด็กชายฐิติโชติ ชาวนา<br>เด็กหญิงขวัญตา ใจหลัก<h2>ครูผู้สอน</h2>ครูสุรีรัตน์ พึ่งชอุ่ม<h2 id="purpose">วัตถุประสงค์ในการสร้างเว็บไซต์</h2>เพื่อให้เพื่อน ๆ ได้เรียนรู้ประวัติศาสตร์สุพรรณบุรีผ่านหลักฐานโบราณคดี รู้จักอาหารและงานฝีมือของชุมชน และนำเรื่องราวท้องถิ่นไปถ่ายทอดให้คนรุ่นต่อไป<aside>'+contact+'</aside>',
[['กรมศิลปากร','อาคารจัดแสดง ๑ · ประวัติเมืองอู่ทองและหลักฐานการค้า','https://www.finearts.go.th/authongmuseum/view/11678-อาคารจัดแสดง-๑'],['เอกชัยสาลี่สุพรรณ','ลักษณะและกลิ่นของขนมสาลี่สุพรรณ','https://ekachai.co.th/'],['มหาวิทยาลัยเทคโนโลยีราชมงคลสุวรรณภูมิ','งานวิจัยเกี่ยวกับสามชุก · กลุ่มจักสานบ้านทุ่งแฝก (PDF)','https://research.rmutsb.ac.th/fullpaper/2555/25552391441124.pdf#page=21']].map(([a,b,c])=>'<a class="ref" target="_blank" rel="noopener" href="'+c+'"><h2>'+a+' ↗</h2>'+b+'</a>').join('')+'<aside>ภาพประกอบสร้างด้วย AI เพื่อสื่อความหมาย สถานที่และบุคคลในภาพเป็นภาพจำลอง</aside>']
const more=require('./lessons.cjs')(content); const home=`${require("./welcome.cjs")}<section class="hero"><div><b>${icon(5)} จังหวัดสุพรรณบุรี</b><h1>เที่ยวเรียนรู้<br><span>สุพรรณบุรี</span></h1><p>ออกสำรวจแหล่งเรียนรู้และของดีท้องถิ่น<br>สัมผัสเสน่ห์เมืองสุพรรณผ่านเรื่องราวใกล้ตัว</p><a class="btn" href="learn.html">เริ่มสำรวจ ${icon(6)}</a></div></section>
${require("./shortcuts.cjs")}`
pages.forEach((file,i)=>fs.writeFileSync(link(i),`<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${names[i]} | เที่ยวเรียนรู้สุพรรณบุรี</title><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="extra.css"><body id="top">${i===0?require("./arrival.cjs"):""}<header><a class="logo" href="index.html"><span>${icon(5)}</span>สุพรรณบุรี</a><nav id="nav" aria-label="เมนูหลัก">${names.map((n,k)=>k===4?`<button class="openLib" aria-haspopup="dialog" aria-controls="library">${icon(4)}ค้นคว้าเพิ่มเติม</button>`:`<a ${i===k?'aria-current="page"':''} href="${link(k)}">${icon(k)}${n}</a>${k===2?require("./topics.cjs"):""}`).join('')}</nav><button id="quiz">${icon(7)} ท้าทายความรู้</button><button aria-label="เมนู" aria-expanded="false" id="menu" aria-controls="nav">${icon(8)}</button></header><main>${i?`<article><img src="${i-1}.png" alt="${['','เจดีย์อิฐโบราณ','ขนมและตะกร้าจักสาน','นักเรียนศึกษาแผนที่','สมุดบันทึกการสำรวจ'][i]}"><div><a href="index.html">หน้าแรก　/　${names[i]}</a><h1>${names[i]}</h1>${i===4?'<button class="openLib" aria-haspopup="dialog" aria-controls="library">ค้นคว้าเพิ่มเติม ↗</button>':""}${content[i]}<br><a class="btn" href="${link((i+1)%5)}">${names[(i+1)%5]} ${icon(6)}</a></div></article>`:home}${more[i]||""}</main>${require("./footer.cjs")(names,link,icon)}<dialog aria-label="ท้าทายความรู้"><form method="dialog"><button aria-label="ปิด">×</button></form><div id="game"></div></dialog>${require("./library.cjs")}<script src="app.js"></script><script src="search.js"></script><script src="explore.js"></script>${i===0?'<script src="visits.js"></script>':""}</body></html>`))









const index={}
for(const file of ['learn.html','local.html','team.html','sources.html']){
const html=fs.readFileSync(file,'utf8')
const clean=s=>s.replace(/<[^>]+>/g,' ')
index[file]=clean(html.split('<article>')[1].split('</article>')[0])
for(const [,id,body] of html.matchAll(/<section id="(\w+)">([\s\S]*?)<\/section>/g))index[file+'#'+id]=clean(body)
}
fs.writeFileSync('search.js','const pageText='+JSON.stringify(index))


