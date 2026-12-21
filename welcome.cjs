const greeting='ยินดีต้อนรับทุกท่านเข้าสู่เว็บไซต์ <strong>แหล่งเรียนรู้และของดีท้องถิ่นจังหวัดสุพรรณบุรี</strong> <i aria-hidden="true">✦</i> จัดทำโดยนักเรียนโรงเรียนวัดสามัคคีธรรม'
module.exports=`<section class="welcome" aria-label="ข้อความต้อนรับ">
<svg class="horn" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9H8L17 4V20L8 15H3ZM6 15L8 21H11L9 16M20 9L22 7M20 15L22 17M20 12H23"/></svg>
<div class="ribbon"><div class="scrollLine"><span>${greeting}</span><span aria-hidden="true">${greeting}</span></div></div>
<button type="button" aria-label="หยุดข้อความวิ่ง" title="หยุดข้อความวิ่ง"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 6V18M16 6V18"/></svg></button></section>`
