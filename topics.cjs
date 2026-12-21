const topics=[
['learn#rice','นาเฮียใช้','สำรวจพันธุ์ข้าว','M5 21Q14 14 15 5M15 9Q10 3 19 2Q21 8 15 9M11 14Q5 13 6 6Q12 7 11 14M10 16Q15 10 21 13Q18 19 10 16'],
['learn#boat','เพลงเรือ','ท่าน้ำวัดประตูสาร','M2 14Q12 17 22 12L18 19H6ZM12 14V4L19 10H12M3 22H21'],
['learn#temple','วัดป่าเลไลยก์','งานวัดในอดีต','M2 21H22M5 21V12M19 21V12M2 12L12 4L22 12ZM12 2V5M10 21V16H14V21'],
['learn#evidence','นักสืบโบราณคดี','ไขปริศนาเหรียญโรมัน','M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L22 22M8 10H12M10 8V12'],
['local#water','แห้วศรีประจันต์','เปิดหน้าดินนาแห้ว','M12 12Q2 12 3 4Q11 4 12 12Q12 3 21 3Q21 11 12 12V15M20 18A8 4 0 1 1 4 18A8 4 0 1 1 20 18'],
['local#cloth','ผ้าทอลาวครั่ง','สืบลายบ้านทุ่งก้านเหลือง','M4 5H20V19H4ZM4 12L12 5L20 12L12 19ZM8 2V5M12 2V5M16 2V5M8 19V22M12 19V22M16 19V22'],
['local#weave','ห้องทดลองจักสาน','ออกแบบลายกระดาษ','M4 4H20V20H4ZM9 4V20M15 4V20M4 9H20M4 15H20'],
['local#taste','ชิมของฝาก','เปรียบเทียบสาลี่กับแห้ว','M4 12H20L17 21H7ZM5 12Q2 7 8 6Q12-1 16 6Q22 7 19 12M10 15V18M14 15V18']]
module.exports=`<div class="discovery"><button id="discover" aria-expanded="false" aria-controls="topics"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M17 7L14 14L7 17L10 10Z"/></svg>สำรวจเพิ่มเติม<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9L12 16L19 9"/></svg></button>
<section id="topics" hidden><div class="topicHead"><div><small>เที่ยวเรียนรู้สุพรรณบุรี</small><h2>วันนี้อยากสำรวจอะไร?</h2></div><button id="surprise"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 3Q11 11 19 12Q11 13 10 21Q9 13 1 12Q9 11 10 3M19 2V8M16 5H22"/></svg>สุ่มหัวข้อ</button></div>
<div class="topicGrid">${topics.map(([url,title,sub,path])=>`<a href="${url.replace('#','.html#')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><span>${title}<small>${sub}</small></span></a>`).join('')}</div></section></div>`
