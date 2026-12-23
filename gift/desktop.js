const q=s=>document.querySelector(s),desk=q('#desk'),menu=q('aside'),search=q('input'),start=q('#start')
const names=['Birthday','Letters','Match','Wish','Terminal','Quotes','Badges',,'Hack Yourself','Fix the Computer','COMAC Catch','The Day That Didn’t Exist','Lo-fi Radio','Once Upon a Time.exe']
const icon=i=>i===13?'<img alt="" src="book.svg">':i===12?'<img alt="" src="record.svg?v=18">':i===10?'<img alt="" src="jet.svg">':i===11?'<img alt="" src="ticket.svg">':i===8?'<img alt="" src="hack.svg">':i===9?'<img alt="" src="repair.svg">':'<img alt="" src="../assets/icons/'+[0,1,5,3,8,4,2,6][i]+'.svg">'
let layer=1,audio,on=false
function beep(){
 if(!on)return
 audio??=new AudioContext()
 const tone=audio.createOscillator(),volume=audio.createGain()
 tone.connect(volume).connect(audio.destination)
 volume.gain.value=.05
 volume.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.14)
 tone.start();tone.stop(audio.currentTime+.15)
}
q('#sound').onclick=()=>radio.toggle()
function toggle(show){
 menu.hidden=!show;start.setAttribute('aria-expanded',show)
 if(show){search.value='';search.oninput();search.focus()}
}
start.onclick=()=>toggle(menu.hidden)
document.addEventListener('pointerdown',e=>{if(!e.target.closest('aside,#start'))toggle(false)})
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
search.oninput=()=>document.querySelectorAll('#list button').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(search.value.toLowerCase()))
search.onkeydown=e=>{if(e.key==='Enter')q('#list button:not([hidden])')?.click()}
q('#hideAll').onclick=()=>{document.querySelectorAll('article').forEach(w=>w.hidden=true);focusWin();toggle(false)}
function button(parent,label,action){
 const b=document.createElement('button');b.innerHTML=label;b.onclick=action;parent.append(b);return b
}
names.forEach((name,i)=>{
 if(i===3)return // Wish is a reward for completing Match.
 const shortcut=button(q("#icons"),icon(i)+name,()=>launch(i))
 if(i===12)q("#icons").insertBefore(shortcut,q("#icons").children[2])
 button(q("#list"),icon(i)+name,()=>launch(i))
})
for(const selector of ["#icons","#list"]){
 const steam=button(q(selector),'<img alt="" src="steam.svg">Steam',()=>{
  toggle(false)
  window.open("https://steampunkgame.vercel.app/","_blank","noopener,noreferrer")
 })
 steam.title="Steampunk flight game · steampunkgame.vercel.app (opens in a new tab)"
}
function focusWin(w){
 const reader=q("#win11.active iframe")
 if(reader&&reader.closest("article")!==w)reader.contentWindow.dispatchEvent(new Event("pauseReading"))
 q('.active')?.classList.remove('active');q('.current')?.classList.remove('current')
 if(!w)return
 const restoring=w.hidden
 w.hidden=false;w.style.zIndex=++layer;w.classList.add('active');w.task.classList.add('current')
 if(restoring&&innerWidth<751&&!w.classList.contains("max"))place(w,(desk.clientWidth-w.offsetWidth)/2,(desk.clientHeight-w.offsetHeight)/2)
}
function place(w,x,y){
 w.style.left=Math.max(0,Math.min(x,desk.clientWidth-w.offsetWidth))+'px'
 w.style.top=Math.max(0,Math.min(y,desk.clientHeight-w.offsetHeight))+'px'
}
function launch(i,reset=false){
 if(!names[i])return
 toggle(false);beep()
 let w=q('#win'+i)
 if(w){
 focusWin(w);if(reset||i===6)render(i,w.querySelector('section'))
 return
 }
 w=document.createElement('article');w.id='win'+i
 w.innerHTML='<div class="bar">'+icon(i)+'<span>'+names[i]+' — Nahal OS</span></div><section></section>'
 desk.append(w)
 const bar=w.firstChild
 const reveal=()=>focusWin([...desk.querySelectorAll('article:not([hidden])')].sort((a,b)=>b.style.zIndex-a.style.zIndex)[0])
 const minimize=()=>{w.hidden=true;reveal()}
 const maximize=()=>w.classList.toggle('max')
 const close=()=>{w.task.remove();w.remove();reveal()}
 for(const [glyph,name,fn] of [['−','Minimize',minimize],['□','Maximize',maximize],['×','Close',close]])button(bar,glyph,fn).ariaLabel=name
 w.task=button(q('#tasks'),icon(i)+'<span> '+names[i]+'</span>',()=>w.classList.contains('active')?minimize():launch(i))
 w.task.title=names[i];w.task.ariaLabel=names[i]
 w.onpointerdown=e=>{if(!e.target.closest('.bar button'))focusWin(w)}
 bar.ondblclick=e=>{if(!e.target.closest('button'))maximize()}
 bar.onpointerdown=e=>{
 if(e.target.closest('button')||w.classList.contains('max'))return
 const dx=e.clientX-w.offsetLeft,dy=e.clientY-w.offsetTop
 bar.setPointerCapture(e.pointerId)
 bar.onpointermove=e=>place(w,e.clientX-dx,e.clientY-dy)
 bar.onlostpointercapture=()=>bar.onpointermove=null
 }
 focusWin(w)
 const offset=innerWidth<751?0:(desk.querySelectorAll('article').length-1)%5*23
 place(w,(desk.clientWidth-w.offsetWidth)/2+offset,(desk.clientHeight-w.offsetHeight)/2+offset)
 render(i,w.lastChild)
}
function paint(){
 const c=q('canvas'),g=c.getContext('2d'),w=c.width=Math.ceil(innerWidth/3),h=c.height=Math.ceil(innerHeight/3)
 let seed=7
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const box=(x,y,a,b,color)=>{g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),a,b)}
 const grad=g.createLinearGradient(0,0,0,h*.77)
 ;['#10151c','#26364a','#6e86a9','#d5c9e9','#f6c1d6'].forEach((s,i)=>grad.addColorStop(i/4,s))
 box(0,0,w,h,grad)
 for(let i=0;i<w*h/250;i++){
 const x=rand()*w,y=rand()*h*.59
 box(x,y,1,1,'#f3eff2')
 if(i%9===0){box(x-1,y,3,1,'#f6c1d6');box(x,y-1,1,3,'#f6c1d6')}
 }
 const r=Math.floor(Math.min(w,h)*.087)
 for(let y=-r;y<=r;y++){
 let a=Math.round(Math.sqrt(r*r-y*y))
 box(w*.84-a,h*.21+y,a*2,1,'#f4d8e5')
 }
 const lake=Math.round(h*.78)
 for(let j=0;j<3;j++)for(let x=0;x<w;x++){
 let y=Math.round(h*(.59+.075*j+.06*Math.sin(x/28+j)+.025*Math.sin(x/9+j*3)+.009*rand()))
 box(x,y,1,lake-y,['#6e86a9','#435675','#26364a'][j])
 }
 box(0,lake,w,h,'#435675')
 for(let i=0;i<w*2;i++)box(rand()*w,lake+rand()*h*.22,Math.ceil(rand()*9),1,i%3?'#6e86a9':'#26364a')
 for(let i=0;i<48;i++)box(w*.84+rand()*22-14,lake+rand()*h*.15,Math.ceil(rand()*9),1,'#f6c1d6')
 for(let x=0;x<w;x+=3){
 const base=h*(.99-.28*Math.pow(Math.abs(2*x/w-1),3)),size=Math.floor(5+rand()*h*.14)
 box(x,base,4,h,'#10151c')
 for(let k=0;k<size;k++){let a=Math.floor(k*.18*(1+k%6/9));box(x-a,base-size+k,2*a+1,1,'#10151c')}
 }
}
onresize=()=>{
 paint();clock()
 document.querySelectorAll("article:not(.max)").forEach(w=>{
  if(innerWidth<751)place(w,(desk.clientWidth-w.offsetWidth)/2,(desk.clientHeight-w.offsetHeight)/2)
  else place(w,parseFloat(w.style.left),parseFloat(w.style.top))
 })
}
function clock(){
 const now=new Date()
 q("time").textContent=innerWidth<751?now.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",hour12:true}):now.toTimeString().slice(0,5)
}
paint();clock();setInterval(clock,10000);launch(0)
function showCollection(data){
 window.collection=data
 for(const i of [1,4,5,6,8]){
 const panel=q('#win'+i+' section')
 if(panel)render(i,panel)
 }
}
function giftStatus(message){
 window.giftMessage=message
 for(const i of [0,1,4,5]){
 const panel=q('#win'+i+' section')
 if(panel)render(i,panel)
 }
}
if(location.hash==='#draft'){
 const draft=localStorage.getItem(draftKey)
 if(draft)showCollection(cleanContent(JSON.parse(draft)))
 giftStatus('Local draft preview')
 q('#unlock').textContent='Exit preview'
 q('#unlock').onclick=()=>location.replace('./?v=8')
}else{
 let api,busy=false
 async function unlockGift(){
 if(busy)return
 busy=true
 toggle(false)
 if(!window.collection)giftStatus('Loading your gift…')
 try{
 api??=await connectGift()
 const data=await api.read()
 if(!data){
 window.collection=null
 giftStatus('No gift published yet. Try Start → Refresh gift.')
 q('#unlock').textContent='Refresh gift'
 return
 }
 showCollection(data)
 giftStatus('♥ Published gift · '+data.letters.length+' letters')
 q('#unlock').textContent='♥　Refresh gift'
 }catch(e){
 window.collection=null
 q('#unlock').textContent='♥　Unlock gift'
 giftStatus(e.code==='permission-denied'&&api
 ?'Ask the host to approve this browser ID, then choose Start → Unlock gift. '+api.uid
 :'Could not load your gift. Try Start → Unlock gift. '+(e.code||''))
 }finally{busy=false}
 }
 q('#unlock').onclick=unlockGift
 window.addEventListener('storage',e=>{if(e.key==='gift.publishedAt')unlockGift()})
 unlockGift()
}

function bootDesktop(login=false){
 const boot=q('#boot'),log=boot.querySelector('pre')
 const lines=['$ ./birthday.sh','[ OK ] Mounted /home/nahal','[ OK ] Started cake.service','[ OK ] Sender names hidden','[ OK ] Loaded birthday desktop','','Welcome back, Nahal ♥']
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(reduced&&!login)return
 const enter=boot.querySelector('button')
 enter.textContent=login?'Log in as Nahal  ♫':'Skip boot »'
 log.textContent=""
 boot.showModal()
 let step=0
 function print(){
 if(step===lines.length){clearInterval(timer);if(!login)boot.close();return}
 log.textContent+=lines[step++]+'\n'
 }
 let timer
 if(reduced)log.textContent=lines.join('\n')
 else{print();timer=setInterval(print,390)}
 boot.onclose=()=>clearInterval(timer)
 boot.oncancel=e=>{if(login)e.preventDefault()}
 enter.onclick=()=>{
 clearInterval(timer)
 boot.close()
 if(login)radio.login()
 }
}
bootDesktop(true)

const off=q('#off'),power=q('#power'),farewell=q('#farewell')
q('#shutdown').onclick=()=>{
 radio.stop()
 toggle(false)
 for(const control of document.querySelectorAll('.hud button')){
 if(control.textContent==='Pause')control.click()
 }
 const log=off.querySelector('pre')
 const lines=['nahal@linux:~$ shutdown now','[ OK ] Saving birthday memories…','[ OK ] Backing up friendships…','[ OK ] Installing another year of life…']
 let step=0,timer
 farewell.hidden=true
 power.textContent='Skip »'
 off.showModal()
 function finish(){
 clearTimeout(timer)
 log.textContent=lines.join('\n')
 farewell.hidden=false
 power.textContent='⏻  Power on'
 power.onclick=()=>{off.close();radio.wake();bootDesktop()}
 }
 function next(){
 if(step===lines.length)return finish()
 log.textContent=lines.slice(0,++step).join('\n')
 timer=setTimeout(next,700)
 }
 off.oncancel=e=>{e.preventDefault();power.click()}
 power.onclick=finish
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)finish()
 else next()
}
q('#effects').onclick=e=>{on=!on;e.target.textContent=on?'♪　Effects on':'♪　Effects off';beep()}
