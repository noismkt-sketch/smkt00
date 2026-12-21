const art=[
`<path fill="#f8ba49" d="M6 31L40 9l34 22v5H6Z"/><path fill="#f76a39" d="M15 30L40 15l25 15Z"/><circle cx="40" cy="25" r="4" fill="#fff1a6"/><path fill="#277976" d="M14 36H66V64H14Z"/><path fill="#fff8da" d="M14 36h9v27h-9zM29 36h8v27h-8zM44 36h8v27h-8zM59 36h8v27h-8z"/><path stroke="#ffcc64" stroke-width="6" d="M12 63H68M7 70H73M11 36H69"/>`,
`<path fill="none" stroke="#a7612e" stroke-width="6" d="M20 42Q22-10 60 42"/><circle fill="#f46644" cx="24" cy="35" r="13"/><circle fill="#ffa716" cx="48" cy="33" r="15"/><circle fill="#ffda44" cx="62" cy="39" r="10"/><path fill="#258e57" d="M45 20Q43 4 65 10Q60 22 45 20M23 24Q9 23 10 12Q27 10 23 24"/><path fill="#c16a2c" d="M8 40H72L63 68Q40 74 17 68Z"/><path stroke="#ffca66" stroke-width="5" d="M14 51H66M18 61H62M25 42L30 68M40 42V68M55 42L50 68"/><rect x="5" y="37" width="70" height="9" rx="4" fill="#ffe190"/>`,
`<circle cx="40" cy="40" r="31" fill="#3774da"/><path fill="#75dc99" d="M12 28Q19 9 40 9L35 20L24 23L28 31L38 34L37 44L46 49L33 65L30 51L22 46L24 39ZM69 30L56 29L50 36L57 45L64 44L62 58Q76 44 69 30"/><ellipse cx="40" cy="40" rx="44" ry="12" transform="rotate(-28 40 40)" stroke="#ffe39b" stroke-width="4" fill="none"/><path fill="white" d="M56 3L59 12L68 15L59 18L56 27L53 18L44 15L53 12Z"/>`,
`<path fill="none" stroke="#ffb320" stroke-width="6" d="M23 20H7Q7 43 27 43M57 20H73Q73 43 53 43"/><path fill="#ffb520" d="M36 44H44V57L56 62H24L36 57Z"/><rect x="21" y="61" width="38" height="10" rx="3" fill="#874123"/><path fill="#ffcc37" d="M18 12H62Q62 50 40 50T18 12"/><path fill="#fff4b9" d="M40 17L44 26L54 27L46 34L48 44L40 39L32 44L34 34L26 27L36 26Z"/><path stroke="#fff1a1" stroke-width="6" d="M18 12H62"/>`,
`<path fill="#2659ad" d="M9 54Q9 39 25 39T41 54V63H9Z"/><path fill="#d94764" d="M39 54Q39 39 55 39T71 54V63H39Z"/><circle cx="25" cy="28" r="13" fill="#ffd197"/><circle cx="55" cy="28" r="13" fill="#ffb782"/><path fill="#473455" d="M12 30Q9 11 25 12Q39 12 38 27Q28 26 23 20ZM42 29Q39 12 55 12Q72 12 69 31L55 21Z"/><path fill="#fff8db" stroke="#e4a548" stroke-width="3" d="M17 48Q30 45 40 52Q50 45 63 48V67Q52 64 40 71Q28 64 17 67ZM40 52V71"/>`,
`<path stroke="#164d68" stroke-width="8" d="M19 62H68M11 44H60M20 26H69"/><path stroke="#fff6df" stroke-width="10" d="M19 59H67M12 41H59M20 23H68"/><path stroke-width="6" fill="none" stroke="#3977dd" d="M68 52H19Q10 59 19 66H68"/><path stroke-width="6" fill="none" stroke="#ef685a" d="M12 34H60Q69 41 60 48H12"/><path stroke-width="6" fill="none" stroke="#129780" d="M69 16H20Q11 23 20 30H69"/><path fill="#ffbf28" d="M42 20H54V43L48 37L42 43Z"/>`]
const entries=[
 ['แหล่งเรียนรู้','learn.html','00896d','76e9be'],
 ['ของดีท้องถิ่น','local.html','d78016','ffdf82'],
 ['ค้นคว้าเพิ่มเติม','openLib','2564bc','90deff'],
 ['ท้าทายความรู้','playQuiz','d34535','ffb294'],
 ['ผู้จัดทำ','team.html','8250bd','e7bbff'],
 ['แหล่งอ้างอิง','sources.html','087c92','91eceb']]
module.exports=`<section class="shortcuts" aria-label="เมนูทางลัด">${entries.map(([name,target,a,b],i)=>{
 const link=target.endsWith('.html')
 return `<${link?'a href="'+target+'"':'button class="'+target+'" aria-haspopup="dialog"'} style="--deep:#${a};--light:#${b};--delay:${i*65}ms"><span><svg aria-hidden="true" viewBox="0 0 80 80">${art[i]}</svg></span>${name}</${link?'a':'button'}>`
}).join('')}</section>`
