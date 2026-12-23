function arcade(panel,cat,earn){
 const title=cat?'Cat.exe':'Fix the Computer',goal=cat?9:12
 const errors=['Cake overflow','Cat on keyboard','RAM full of memes','Alarm at 6 AM','Wifi ate the cake','Nap interrupted','Age update due','Disk full of selfies','Birthday.exe froze','Party.exe lagging','Candles overheating','Monday detected']
 const key='nahal.best.'+title
 let best=0
 try{best=Number(localStorage.getItem(key))||0}catch{}
 panel.classList.add('arcade')
 function intro(result,detail){
 panel.innerHTML=icon(cat?8:9)+'<h2></h2><p></p><small></small><br><button></button>'
 panel.querySelector('h2').textContent=result||title
 panel.querySelector('p').textContent=detail||(cat?'Tap the runaway cat 9 times in 20 seconds. Each catch makes it faster!':'Close 12 errors with × before all six slots fill up. The last few arrive fast!')
 panel.querySelector('small').textContent=best?'BEST TIME · '+best.toFixed(1)+'s':'NAHAL OS  /  ARCADE'
 const play=panel.querySelector('button')
 play.textContent=result?'Play again ↻':'▶ Start game'
 play.onclick=run
 }
 function run(){
 panel.innerHTML='<div class="hud"><span></span><span></span><button>Pause</button></div><div class="arena"></div>'
 const arena=panel.lastChild,[score,clock,pause]=panel.firstChild.children
 const win=panel.parentNode
 let hits=0,elapsed=0,last=performance.now(),next=0,done=false,paused=false,target
 function stop(won){
 done=true
 if(won){
 earn(cat?5:6)
 if(!best||elapsed<best){best=elapsed;try{localStorage.setItem(key,best)}catch{}}
 }
 intro(won?(cat?'Caught red-pawed!':'System restored!'):(cat?'The cat escaped!':'System overloaded!'),
 hits+' / '+goal+(cat?' catches':' errors closed')+' in '+elapsed.toFixed(1)+'s. '+(won?(cat?'The keyboard is yours again.':'Birthday services are back online.'):'Give it another go.'))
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
 clock.textContent=cat?Math.ceil(20-elapsed)+'s':arena.childElementCount+' / 6 errors'
 }
 function hit(e){
 if(done||paused)return
 beep()
 if(!cat)e.currentTarget.closest('.fault').remove()
 if(++hits===goal)return stop(true)
 if(cat)move()
 hud()
 }
 function move(){
 const x=10+Math.random()*80
 target.style.left=x+'%'
 target.style.top=(14+Math.random()*72)+'%'
 target.style.scale=(x>50?'-1':'1')+' 1'
 next=elapsed+1.45-hits*.095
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
 if(cat){
 arena.classList.add('chase')
 target=button(arena,icon(8),hit)
 target.ariaLabel='Catch cat'
 move()
 }else spawn()
 hud()
 function tick(now){
 if(done||!arena.isConnected)return
 if(win.hidden||!win.classList.contains('active')||document.hidden||!menu.hidden)setPaused(true)
 if(!paused){
 elapsed+=Math.max(0,now-last)/1000
 if(cat&&elapsed>=20)return stop(false)
 if(elapsed>=next)cat?move():spawn()
 if(!done)hud()
 }
 last=now
 requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
 }
 intro()
}
