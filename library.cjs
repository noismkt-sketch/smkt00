const resources=[
['ประวัติศาสตร์','พิพิธภัณฑสถานแห่งชาติ สุพรรณบุรี','ดูนิทรรศการและข่าวกิจกรรมของพิพิธภัณฑ์','https://www.finearts.go.th/suphanburimuseum'],
['โบราณคดี','พิพิธภัณฑสถานแห่งชาติ อู่ทอง','ตามรอยลูกปัดและเหรียญโรมันในอาคารจัดแสดง ๑','https://www.finearts.go.th/authongmuseum/view/11678-อาคารจัดแสดง-๑'],
['เกษตรกรรม','ศูนย์เมล็ดพันธุ์ข้าวสุพรรณบุรี','ติดตามงานด้านเมล็ดพันธุ์ข้าวของกรมการข้าวในพื้นที่','https://spb-rsc.ricethailand.go.th/'],
['อ่านง่าย','สารานุกรมไทยสำหรับเยาวชนฯ','อ่านเรื่องข้าว ตั้งแต่การปลูกจนถึงการเก็บเกี่ยว','https://saranukromthai.or.th/smallchild/118'],
['ภูมิปัญญาท้องถิ่น','องค์การบริหารส่วนตำบลป่าสะแก','รู้จักกลุ่มทอผ้าโบราณและการสืบทอดลวดลายผ้าลาวครั่ง','https://www.pasakae.go.th/trv-otp-detail?id=177&page=5'],
['วิทยาศาสตร์','คลังความรู้ SciMath','ค้นหาบทเรียนและสื่อการทดลอง ลองใช้คำค้น “พืช” หรือ “ดิน”','https://www.scimath.org/']]
module.exports=`<dialog id="library" aria-labelledby="libTitle"><div class="topicHead"><div><small>เว็บไซต์ภายนอก • เปิดในแท็บใหม่</small><h2 id="libTitle">ค้นคว้าเพิ่มเติม</h2></div><form method="dialog"><button aria-label="ปิดคลังความรู้">×</button></form></div>
<div class="resources">${resources.map(([tag,name,desc,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><small>${tag}</small><strong>${name}</strong><span>${desc}</span><i aria-hidden="true">↗</i></a>`).join('')}</div>
<a class="bibliography" href="sources.html">ดูแหล่งอ้างอิงที่ใช้จัดทำเว็บไซต์ →</a></dialog>`
