function gate23(panel,earn){
 const scenes={
 start:['19:57 · Gate 23','Nahal','I clicked a save file from 2021. Now I’m in an empty airport. The departures board has eight completed games, seven unfinished ones… and my name.','Check the boarding pass','pass','Follow the ringing phone','call'],
 pass:['19:58 · Departures','Gate agent','“ALL HAIL COMAC.” That’s what you wrote under meal preferences. We also have a later request for a Boeing. Care to explain?','Stand by COMAC','comac','Ask for the 747','boeing'],
 comac:['19:59 · Runway','Nahal','A C919 rolls past. In every window someone is holding one letter of a banner. It says HAPPY BIRTHDAY NAHA… Wait. Where’s the L?','Look behind me','friends','Board anyway','sky'],
 boeing:['19:59 · Hangar','Gate agent','You’re sure? The last time you saw a 747 you started an entire argument. We’ve saved the transcript as your in-flight entertainment.','Take the flight','loop','Answer the phone','call'],
 call:['19:58 · Incoming call','A familiar voice','“Nahal? You’re muted.” I look down. My boarding pass has a tiny green Join Call button. A paper plane slides out from under the phone.','Join the call','friends','Unfold the plane','paper'],
 paper:['19:59 · Paper plane','Nahal','On the back is a list of games I never finished. Someone added a new entry in pink ink. “Tonight, with us.”','Start a new save','friends','Keep the old save','loop'],
 friends:['20:00 · Arrivals','Everyone','The lights come on. Someone’s holding a giant cardboard L upside down. Everyone is laughing, talking over each other, trying to sing in time. I forget all about the flight.','Make a wish','home'],
 home:['Ending 01 · Right on time','A note for Nahal','Of all the places we could have met, we ended up in the same little corner of the internet. I’m so glad we did. Happy birthday, Nahal. ♥'],
 sky:['Ending 02 · Window seat','Nahal','The pilot banks left. Below us, the runway lights spell out the missing L. My headset crackles. Eight people are singing Happy Birthday in eight different keys.'],
 loop:['Ending 03 · Autosave','System','Welcome back to 2021. Your downloads have finished. Estimated time to clear your backlog… five more birthdays.']
 }
 const key='gate23.save'
 let state={at:'start',ends:[]}
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Object.hasOwn(scenes,saved.at)&&Array.isArray(saved.ends))state=saved}catch{}
 panel.classList.add('novel')
 function show(at){
 const [place,voice,text,a,next,b,other]=scenes[at]
 state.at=at
 if(!a&&!state.ends.includes(at))state.ends.push(at)
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
 if(state.ends.length===3)earn(8)
 panel.innerHTML='<div class="view"><span></span></div><div class="dialogue"><b></b><p></p><div></div></div><div class="routes"></div>'
 const view=panel.firstChild,dialogue=view.nextSibling,choices=dialogue.lastChild
 view.firstChild.textContent=place
 if(voice==='Gate agent')view.insertAdjacentHTML('beforeend','<img alt="Cat at the gate" src="../assets/images/cat.svg">')
 if(at==='home')view.insertAdjacentHTML('beforeend','<img alt="Birthday cake" src="cake.svg">')
 if(['call','paper','friends','home'].includes(at))view.classList.add('twilight')
 if(at==='sky')view.classList.add('airborne')
 dialogue.firstChild.textContent=voice
 dialogue.children[1].textContent=text
 button(choices,a||'Play again',()=>show(next||'start'))
 if(b)button(choices,b,()=>show(other))
 if(!a)button(choices,'Open letters',()=>launch(1))
 panel.lastChild.textContent=state.ends.length+' / 3 endings'
 if(a&&at!=='start')button(panel.lastChild,'Restart',()=>show('start'))
 panel.scrollTop=0
 }
 show(state.at)
}

function catchJets(panel,earn){
 panel.classList.add('arcade')
 function intro(title,desc,won=false){
 panel.innerHTML=icon(10)+'<h2>'+title+'</h2><p>'+desc+'</p><p>Tap a lane, drag or use ← → to move the runway.</p>'
 if(won){
  panel.lastChild.remove()
  panel.firstChild.remove()
  const card=document.createElement('div')
  card.className='cookLogin'
  panel.append(card)
  for(const [name,value] of [['Username','Nabal'],['Password','TheBirthdayBoy']]){
   const row=document.createElement('div')
   card.append(row)
   const label=document.createElement('label')
   label.textContent=name
   const field=document.createElement('input')
   field.readOnly=true
   field.value=value
   field.type=name==='Password'?'password':'text'
   label.append(field)
   row.append(label)
   if(name==='Password'){
    const show=button(row,'Show',()=>{
     field.type=field.type==='password'?'text':'password'
     show.textContent=field.type==='password'?'Show':'Hide'
    })
   }
   let timer
   const copy=button(row,'Copy',async()=>{
    clearTimeout(timer)
    try{
     await navigator.clipboard.writeText(value)
     copy.textContent='Copied ✓'
    }catch{
     field.type='text'
     if(name==='Password')label.nextElementSibling.textContent='Hide'
     field.focus()
     field.select()
     copy.textContent='Copy manually'
    }
    timer=setTimeout(()=>copy.textContent='Copy',2200)
   })
   copy.setAttribute('aria-label','Copy '+name.toLowerCase())
   copy.setAttribute('aria-live','polite')
   field.onclick=()=>copy.click()
  }
  const gift=button(panel,"Open Cozy Cookbook ↗",()=>window.open("https://cozycookbook.duckdns.org/login","_blank","noopener,noreferrer"))
  gift.title="Cozy Cookbook · opens in a new tab"
  gift.after(" ")
 }
 button(panel,'▶ '+(title==='COMAC Catch'?'Start flight':'Fly again'),play)
 }
 function play(){
 panel.innerHTML='<div class="hud"><span></span><span></span><button>Pause</button></div><div class="airfield" tabindex="0" aria-label="Runway, left and right arrows"><div class="strip">▲</div></div>'
 const field=panel.lastChild,strip=field.firstChild,[points,hearts,pause]=panel.firstChild.children
 const win=panel.parentNode
 let lane=2,score=0,lives=3,paused=false,last=performance.now(),next=0,t=0,serial=0
 const jets=[]
 function move(n){lane=Math.max(0,Math.min(4,n));strip.style.left=lane*20+'%'}
 function hud(){points.textContent=score+' / 10';hearts.textContent='♥'.repeat(lives)}
 function steer(e){
 if(paused)return
 const r=field.getBoundingClientRect()
 move(Math.floor((e.clientX-r.left)*5/r.width))
 }
 field.onpointerdown=e=>{field.setPointerCapture(e.pointerId);steer(e)}
 field.onpointermove=e=>{if(field.hasPointerCapture(e.pointerId))steer(e)}
 win.onkeydown=e=>{
 if(!field.isConnected||paused||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();move(lane+(e.key==='ArrowRight'?1:-1))
 }
 function hold(value){
 paused=value;last=performance.now()
 field.classList.toggle('paused',value);pause.textContent=value?'Resume':'Pause'
 if(!value)field.focus()
 }
 pause.onclick=()=>hold(!paused)
 function spawn(){
 const good=serial++%3!==1
 const n=Math.floor(Math.random()*5)
 const el=document.createElement('div')
 el.className='plane '+(good?'good':'bad')
 el.innerHTML=icon(10)+(good?'COMAC':'BOEING')
 el.style.left=n*20+'%'
 field.append(el);jets.push({el,n,good,start:t})
 next=t+Math.max(.76,1.25-serial*.035)
 }
 function frame(now){
 if(!field.isConnected)return
 if(!paused&&(win.hidden||!win.classList.contains('active')||!menu.hidden||document.hidden))hold(true)
 if(!paused){
 t+=Math.min(.08,Math.max(0,(now-last)/1000))
 if(t>=next)spawn()
 for(const jet of [...jets]){
 const y=(t-jet.start)/2.6
 jet.el.style.top='calc('+y*100+'% - '+y*100+'px)'
 if(y<1)continue
 const caught=jet.n===lane
 if(caught&&jet.good){score++;beep()}
 else if(caught||jet.good){lives--;field.animate([{backgroundColor:'#a44c70'},{backgroundColor:'#26364a'}],300)}
 jet.el.remove();jets.shift();hud()
 if(lives===0||score===10){
 win.onkeydown=null
 if(score===10)earn(7)
 return score===10?intro('ALL HAIL COMAC','Ten safe landings. A birthday delivery has arrived for Captain Nahal!',true):intro('Grounded!',score+' COMAC jets landed. Missing a COMAC or catching a Boeing costs one heart.')
 }
 }
 }
 last=now;requestAnimationFrame(frame)
 }
 move(2);hud();field.focus();requestAnimationFrame(frame)
 }
 intro('COMAC Catch','Catch 10 mint COMAC jets. Miss one or catch a pink Boeing and you lose a heart. You have three.')
}
