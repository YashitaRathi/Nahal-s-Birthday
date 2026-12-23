function onceStory(panel,earn){
 panel.innerHTML='<canvas width="240" height="100" aria-label="A sunset over a mountain lake"></canvas><div class="page"><small></small><p aria-live="polite"></p><div class="actions"></div><div class="tools"></div></div>'
 const [sky,title,line,actions,tools]=['canvas','small','p','.actions','.tools'].map(s=>panel.querySelector(s))
 const g=sky.getContext('2d')
 function rect(color,x,y,w,h){g.fillStyle=color;g.fillRect(Math.floor(x),Math.floor(y),w,h)}
 const shades=['#31336b','#504580','#785594','#b16c9a','#e68f99','#ffb58d','#ffda99']
 shades.forEach((c,i)=>rect(c,0,i*10,240,10))
 for(let i=0;i<48;i++)rect('#ffefd2',i*83%240,i*i*7%32,1,1)
 for(let y=-12;y<=12;y++){
  const r=Math.round(Math.sqrt(144-y*y))
  rect('#fff0bb',153-r,42+y,2*r+1,1)
 }
 for(let i=0;i<23;i++)rect('#ffc6ae',i*97%240,25+i*13%28,6+i%17,1)
 for(let x=0;x<240;x++){
  rect('#77517b',x,59-18*Math.abs(Math.sin(x/39))+3*Math.sin(x/6),1,32)
  rect('#413867',x,62-12*Math.cos(x/16)-3*Math.sin(x/4),1,30)
 }
 rect('#99608d',0,64,240,36)
 for(let i=0;i<260;i++){
  const x=i*113%241
  rect(Math.abs(x-153)<14?'#ffcf90':i%2?'#d68399':'#624979',x,64+i*17%36,1+i%8,1)
 }
 for(let x=0;x<240;x++){
  const y=93-22*Math.pow(Math.abs(x-120)/120,3)+2*Math.sin(x/12)
  rect('#1d1b40',x,y,1,40)
  if(x%7===0&&(x<70||x>182)){
   const h=Math.floor(9+Math.abs(x-120)**3/49000+6*Math.sin(x))
   for(let k=0;k<h;k++){
    const r=Math.floor(k/5)-Math.floor(k%7/4)
    rect('#1d1b40',x-r,y-h+k,2*r+1,2)
   }
  }
 }
 const intro='Once upon a time…'
 const lines=[intro,intro,intro,intro,'Once upon a different time…',intro,'Are you expecting something?',intro,"Fine. Let’s start properly.",intro,
 'How would you like to continue?',intro,
 '$ sudo continue\nPermission denied.\n$ sudo chmod +x story\nAlready executable. The problem is you.',
 'You finished eight visual novels, Nahal. Surely you can finish this one.',
 'Downloading character development…','One last click. I promise.']
 let step=0,idle=0,auto=false,elapsed=0,ended=false,dodges=0
 try{if(localStorage.onceStory==='unfinished')step=-1;localStorage.onceStory='unfinished'}catch{}
 function add(parent,label,fn){
  return button(parent,label,()=>{idle=0;fn()})
 }
 function page(name,text){
  title.textContent=name
  line.textContent=text
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)line.animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0)"}],{duration:480,easing:"steps(28)"})
  actions.className="actions"
  line.className=step===12&&!ended?'shell':''
  actions.replaceChildren()
  tools.replaceChildren()
  elapsed=0
 }
 function finish(secret){
  ended=true
  auto=false
  try{localStorage.onceStory='finished'}catch{}
  page(secret?'★ SECRET ENDING · PATIENCE':'★ ENDING · TIME WELL WASTED',
   secret?'For thirty seconds, Nahal let the narrator finish a sentence.\nThe sun set. The lake went quiet. And everyone he loved was waiting on the other shore.\nHappy birthday, Nahal. ♡':
   'Once upon a time, there was a boy named Nahal. He spent several minutes clicking through absolutely nothing.\nAnd somehow, we still love him.\nHappy birthday, idiot. ♡')
  earn(9)
  add(actions,'Play again',()=>{ended=false;try{localStorage.onceStory='unfinished'}catch{};show(0)})
 }
 function saves(){
  page('LOAD GAME · 20 SAVES','Every save begins “Once upon a time…”')
  actions.className='actions slots'
  for(let i=1;i<=20;i++)add(actions,String(i).padStart(2,'0'),()=>show(0))
  add(tools,'Back',()=>show(step))
 }
 function boss(){
  const lane=document.createElement('div')
  actions.append(lane)
  lane.className='chase'
  dodges=0
  const target=add(lane,'FINISH THE STORY',()=>{
   if(dodges<3)dodge()
   else line.textContent='This button is on strike. Try the other one.'
  })
  function dodge(){
   if(dodges>=3)return
   idle=0
   lane.style.justifyContent=++dodges%2?'flex-end':'flex-start'
   target.style.fontSize=(18-3*dodges)+'px'
   if(dodges===3)add(actions,'I LOVE BOEING',()=>finish(false))
  }
  target.onpointerenter=e=>{if(e.pointerType==='mouse')dodge()}
 }
 function show(n){
  step=n
  page(n<10?'01 · THE PROLOGUE':n<12?'02 · FREE WILL':n===12?'03 · ROOT ACCESS':n<15?'04 · PERSONAL GROWTH':'05 · FINAL BOSS',n<0?'Welcome back, quitter.':lines[n])
  if(n===10){
   for(const choice of ['Continue','Skip introduction','Load saved game','Leave'])add(actions,choice,()=>show(11))
  }else if(n===14){
   actions.innerHTML='<progress max="100" value="0"></progress><span>0%</span>'
  }else if(n===15)boss()
  else add(actions,'Click to continue ▸',()=>{auto=false;show(n+1)})
  if(n>=0&&n<10){
   add(tools,auto?'Stop auto':'Auto',()=>{auto=!auto;show(n)})
   add(tools,'Skip',()=>{auto=false;show(0)})
   add(tools,'Load',()=>{auto=false;saves()})
  }
 }
 show(step)
 let last=performance.now()
 const timer=setInterval(()=>{
  if(!panel.isConnected){clearInterval(timer);return}
  const now=performance.now(),dt=Math.min(250,now-last)
  last=now
  if(ended||document.hidden||!panel.closest('article.active:not([hidden])'))return
  idle+=dt
  elapsed+=dt
  if(idle>=30000){finish(true);return}
  if(auto&&elapsed>=1500)show((step+1)%4)
  if(step===14){
   const percent=Math.max(0,Math.floor(Math.min(99,elapsed/16,(4500-elapsed)/20)))
   actions.firstChild.value=percent
   actions.lastChild.textContent=percent+'%'
   if(elapsed>=4700)show(15)
  }
 },100)
}
