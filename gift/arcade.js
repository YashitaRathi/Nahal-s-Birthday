function arcade(panel,earn){
 const title='Fix the Computer',goal=12
 const errors=['Cake overflow','Cat on keyboard','RAM full of memes','Alarm at 6 AM','Wifi ate the cake','Nap interrupted','Age update due','Disk full of selfies','Birthday.exe froze','Party.exe lagging','Candles overheating','Monday detected']
 const key='nahal.best.'+title
 let best=0
 try{best=Number(localStorage.getItem(key))||0}catch{}
 panel.classList.add('arcade')
 function intro(result,detail){
 panel.innerHTML=icon(9)+'<h2></h2><p></p><small></small><br><button></button>'
 panel.querySelector('h2').textContent=result||title
 panel.querySelector('p').textContent=detail||'Close 12 errors with × before all six slots fill up. The last few arrive fast!'
 panel.querySelector('small').textContent=best?'BEST TIME · '+best.toFixed(1)+'s':'NAHAL OS  /  ARCADE'
 const play=panel.querySelector('button')
 play.textContent=result?'Play again ↻':'▶ Start game'
 play.onclick=run
 }
 function run(){
 panel.innerHTML='<div class="hud"><span></span><span></span><button>Pause</button></div><div class="arena"></div>'
 const arena=panel.lastChild,[score,clock,pause]=panel.firstChild.children
 const win=panel.parentNode
 let hits=0,elapsed=0,last=performance.now(),next=0,done=false,paused=false
 function stop(won){
 done=true
 if(won){
 earn(6)
 if(!best||elapsed<best){best=elapsed;try{localStorage.setItem(key,best)}catch{}}
 }
 intro(won?'System restored!':'System overloaded!',
 hits+' / '+goal+' errors closed in '+elapsed.toFixed(1)+'s. '+(won?'Birthday services are back online.':'Give it another go.'))
 }
 function setPaused(value){
 paused=value
 pause.textContent=value?'Resume':'Pause'
 arena.inert=value
 arena.classList.toggle('paused',value)
 last=performance.now()
 }
 pause.onclick=()=>setPaused(!paused)
 function hud(){
 score.textContent=hits+' / '+goal
 clock.textContent=arena.childElementCount+' / 6 errors'
 }
 function hit(e){
 if(done||paused)return
 beep()
 e.currentTarget.closest('.fault').remove()
 if(++hits===goal)return stop(true)
 hud()
 }
 function spawn(){
 const slots=[1,2,3,4,5,6].filter(n=>!arena.querySelector('[data-slot="'+n+'"]'))
 const n=slots[Math.floor(Math.random()*slots.length)]
 const box=document.createElement('div')
 box.dataset.slot=n
 box.className='fault'
 box.style.gridArea=Math.ceil(n/2)+' / '+(n%2?1:2)
 const msg=errors[(hits+arena.childElementCount)%errors.length]
 box.innerHTML='<div>! ERROR<button aria-label="Close error">×</button></div>'+msg
 box.querySelector('button').onclick=hit
 arena.append(box)
 if(arena.childElementCount===6)return stop(false)
 next=elapsed+1.45-.075*hits
 }
 spawn()
 hud()
 function tick(now){
 if(done||!arena.isConnected)return
 if(win.hidden||!win.classList.contains('active')||document.hidden||!menu.hidden)setPaused(true)
 if(!paused){
 elapsed+=Math.max(0,now-last)/1000
 if(elapsed>=next)spawn()
 if(!done)hud()
 }
 last=now
 requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
 }
 intro()
}
