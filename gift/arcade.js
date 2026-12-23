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
 if(won){
  const gift=button(panel,"Open your gift ♡",()=>chocolateCat(panel,run))
  panel.insertBefore(gift,panel.querySelector("button"))
 }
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

function chocolateCat(panel,replay){
 const candles=[66,82,98].map((x,i)=>`
  <g transform="translate(${x} ${i===1?0:5})">
   <path fill="${i===1?'#95e3d2':'#ff98ba'}" stroke="#382038" d="M-3 21h6v20h-6z"/>
   <path stroke="#fff5d8" stroke-width="2" d="M-2 27l4-3m-4 10 4-3m-4 9 4-3"/>
   <path stroke="#402436" d="M0 21v-4"/>
   <g class="flame"><path fill="#ff9345" d="M0 5l5 8-1 4-4 2-4-2-1-4Z"/><path fill="#fff6ac" d="M0 10l3 6-3 2-3-2Z"/></g>
   <path class="puff" stroke="#ece4ff" fill="none" d="M0 17q-6-4 0-8t0-7"/>
  </g>`).join('')
 panel.innerHTML=`<div class="cocoa" data-phase="0">
 <small>✦　CHOCOLATE CAT　✦</small>
 <svg viewBox="0 0 180 130" role="img" aria-label="A chocolate layer cake with cat ears, whiskers and three candles">
 <ellipse fill="#141931" cx="90" cy="106" rx="81" ry="21"/>
 <ellipse fill="#9b8fc1" cx="90" cy="103" rx="81" ry="20"/>
 <ellipse fill="#ffe1e9" cx="90" cy="100" rx="81" ry="19"/>
 <ellipse fill="#d4b1d1" cx="90" cy="100" rx="73" ry="14"/>
 <path fill="#512838" stroke="#311929" stroke-width="2" d="M24 65h116v22c0 34-116 34-116 0Z"/>
 <path fill="#f9b483" d="M25 79c0 33 114 33 114 0v6c0 33-114 33-114 0Z"/>
 <path fill="#824336" stroke="#391b2c" stroke-width="2" d="M24 65Q24 53 35 47L36 21Q37 17 41 20L62 36Q82 32 102 36L123 20Q127 17 128 21L129 47Q140 53 140 65C140 101 24 101 24 65Z"/>
 <path fill="#f39c93" d="M41 42l1-15 13 11ZM123 42l-1-15-13 11Z"/>
 <path fill="#ba6950" d="M29 64Q31 49 53 46Q36 53 29 64M38 76Q51 84 70 85Q51 88 38 76"/>
 ${candles}
 <g fill="#2a1726"><ellipse cx="61" cy="61" rx="4" ry="6"/><ellipse cx="103" cy="61" rx="4" ry="6"/></g>
 <g fill="#fff4cc"><circle cx="60" cy="59" r="1.6"/><circle cx="102" cy="59" r="1.6"/></g>
 <path stroke="#ffdaaf" stroke-width="1.8" fill="none" d="M73 68q4 7 9 0 5 7 9 0M50 62l-12-2m12 6-11 2m75-6 12-2m-11 7 10 2"/>
 <path fill="#ffaab0" d="M78 63h8l-4 5Z M53 68h8v3h-8zM103 68h8v3h-8z"/>
 <g class="inside"><path fill="#381924" d="M97 91l18-25 25 2v23l-43 21Z"/></g>
 <g class="slice">
 <path fill="#683133" d="M96 90l19-24 25 2v20q-1 20-44 24Z"/>
 <path fill="#ffcb99" d="M96 99l19-24 25 2v6l-25-2-19 24Z"/>
 <path fill="#512838" d="M96 90q42-5 44-22v20q-1 20-44 24Z"/>
 <path fill="#f9b483" d="M96 99q42-5 44-20v6q-2 15-44 20Z"/>
 <path fill="#824336" d="M96 90l19-24 25 2q-2 17-44 22Z"/>
 <path fill="none" stroke="#ffdaaf" stroke-width="1.8" d="M115 67l10 2"/>
 </g>
 <g class="knife" transform="translate(113 65) rotate(-32)">
 <path fill="#e3f6ff" stroke="#251c38" d="M-23 0q2 9 27 8V0Z"/>
 <path fill="#91afcd" d="M-19 3l22 1v3q-15 0-22-4"/>
 <rect x="4" y="-1" width="24" height="8" rx="2" fill="#ef92a9" stroke="#251c38"/>
 <path stroke="#fff6da" stroke-width="2" d="M9 3h2m10 0h2"/>
 </g>
 </svg>
 <p aria-live="polite"></p><button></button></div>`
 const box=panel.firstChild,action=box.lastChild
 const steps=[['Make a wish, Nahal.','Blow out the candles'],['Candles out. Time for chocolate!','Pick up the knife'],['Tap the cake to cut your slice.','Cut the cake'],['Happy birthday, Nahal! First slice is yours. ♡','Play again ↻']]
 let phase=0
 function draw(){
  box.dataset.phase=phase
  box.querySelector('p').textContent=steps[phase][0]
  action.textContent=steps[phase][1]
 }
 action.onclick=()=>{
  if(phase===3)return replay()
  beep()
  phase++
  draw()
 }
 box.querySelector('svg').onclick=()=>{if(phase<3)action.click()}
 draw()
}
