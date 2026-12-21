const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const {DatabaseSync}=require('node:sqlite')
const db=new DatabaseSync(process.env.STATS_DB||path.join(__dirname,'visits.sqlite'))
db.exec('CREATE TABLE IF NOT EXISTS daily(day TEXT PRIMARY KEY, views INTEGER NOT NULL)')
const count=db.prepare('INSERT INTO daily VALUES(?,1) ON CONFLICT(day) DO UPDATE SET views=views+1')
const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Bangkok'})
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',jpg:'image/jpeg',png:'image/png',font:'font/ttf'}
const allowed=new Set(fs.readdirSync(__dirname).filter(n=>/^[\w-]+\.(html|css|js|jpg|png|font)$/.test(n)))
http.createServer((req,res)=>{
 res.setHeader('Cache-Control','no-store')
 const file=req.url.split('?')[0].slice(1)||'index.html'
 if(file==='api/views'&&req.method==='POST'&&req.headers['x-suphan']==='home'){
  try{
   const day=date.format(Date.now())
   count.run(day)
   const rows=db.prepare('SELECT * FROM daily ORDER BY day DESC LIMIT 7').all()
   res.setHeader('Content-Type','application/json')
   return res.end(JSON.stringify({day,total:db.prepare('SELECT SUM(views) AS n FROM daily').get().n,days:Object.fromEntries(rows.map(r=>[r.day,r.views]))}))
  }catch{return res.writeHead(503).end()}
 }
 if(!allowed.has(file)||req.method!=='GET')return res.writeHead(404).end()
 res.setHeader('Content-Type',types[file.split('.').pop()])
 fs.createReadStream(path.join(__dirname,file)).on('error',()=>res.destroy()).pipe(res)
}).listen(Number(process.env.PORT||8080),process.env.HOST||'127.0.0.1',function(){console.log('http://localhost:'+this.address().port)})
