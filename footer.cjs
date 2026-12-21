module.exports=(names,link,icon)=>`<footer class="end">
<svg class="horizon" viewBox="0 0 1440 145" preserveAspectRatio="none" aria-hidden="true">
<defs>
<linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#ffe299"/><stop offset="1" stop-color="#f2a344"/></linearGradient>
<path id="stupa" d="M-46 0v-7h8v-6h7v-6h6q19-13 19-35h-4l5-6 2-16 3-30 3 30 2 16 5 6h-4q0 22 19 35h6v6h7v6h8v7Z"/>
<path id="tree" d="M-18 0Q-27-15-13-19Q-9-37 5-26Q17-27 16-14Q27-10 19 0Z"/>
</defs>
<circle cx="1080" cy="84" r="78" fill="#ffe5a2" opacity=".38"/><circle cx="1080" cy="84" r="63" fill="url(#sunset)"/>
<path fill="#b5dcc2" d="M0 55Q100 13 240 66T520 74Q650 45 730 66T922 70Q1000 48 1150 83L1440 28V145H0Z"/>
<path fill="#53aa91" d="M0 50Q200 115 380 83T695 92T990 76T1250 75L1440 49V145H0Z"/>
<g fill="#117563"><use href="#stupa" transform="translate(1155 98) scale(.86)"/><use href="#stupa" transform="translate(1212 95) scale(.52)"/><use href="#tree" x="1100" y="101"/><use href="#tree" x="1245" y="92"/><use href="#tree" x="1280" y="86"/><use href="#tree" x="217" y="91"/><use href="#tree" x="182" y="85"/></g>
<path fill="#117563" d="M0 76Q230 65 440 114T858 112Q1020 93 1190 91T1440 54V145H0Z"/>
<path fill="#064b43" d="M0 71C350 146 576 96 829 112S1200 127 1440 66V146H0Z"/>
<path fill="none" stroke="#efcc7c" stroke-width="2" d="M0 71C350 146 576 96 829 112S1200 127 1440 66"/>
<path d="M906 35q10-2 16 6 5-10 16-10M950 21q7 0 11 5 5-7 12-7M961 48q6-1 10 4 4-6 11-6" fill="none" stroke="#176758" stroke-width="3"/>
</svg>
<div class="footwrap">
<div class="footgrid">
<section class="signature"><a href="index.html"><span>${icon(5)}</span>สุพรรณบุรี</a>
<div>แหล่งเรียนรู้และของดีท้องถิ่น<br>จังหวัดสุพรรณบุรี</div>
<a class="school" href="team.html">${icon(1)} โรงเรียนวัดสามัคคีธรรม</a></section>
<section><h2>สำรวจเว็บไซต์</h2>${[0,1,2].map(k=>'<a href="'+link(k)+'">'+names[k]+'</a>').join('')}</section>
<section><h2>เกี่ยวกับโครงงาน</h2><a href="team.html#purpose">วัตถุประสงค์</a><a href="team.html">ผู้จัดทำ</a><a href="sources.html">แหล่งอ้างอิง</a><button class="openLib" aria-haspopup="dialog" aria-controls="library">ค้นคว้าเพิ่มเติม ↗</button></section>
<section class="reach"><h2>ติดต่อเรา</h2>
<a href="tel:0871717062"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3H9L11 8L8 11Q10 15 14 16L16 13L21 15V19Q21 22 17 21Q5 18 3 7Q2 3 5 3Z"/></svg>087-1717062</a>
<a href="mailto:Smkt@gmail.com"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6L12 13L21 6"/></svg>Smkt@gmail.com</a></section>
</div>
<div class="base"><span>© โรงเรียนวัดสามัคคีธรรม</span><a href="#top">กลับขึ้นด้านบน ${icon(6)}</a></div>
</div></footer>`

