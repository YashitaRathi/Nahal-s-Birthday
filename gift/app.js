function render(id,panel){
if(id===12)return anubis.open(panel)
const $=s=>s==="output"?document.querySelector(s):panel.querySelector(s.replace(/^section /,""))
if([1,4,5].includes(id)&&!window.collection){
 panel.textContent=window.giftMessage||'Loading your gift…'
 return
}
let notes=[],facts=[],live=false
if(window.collection){live=true;facts=collection.facts.length?collection.facts:["No facts saved yet."];notes=collection.letters.map(s=>({name:s.split("|")[0].trim(),message:s.slice(s.indexOf("|")+1).trim()}))}
function home(){panel.innerHTML='<small>✦　PLAYER ONE　✦</small><img src=cake.svg alt="Pixel birthday cake"><h1>Happy birthday, Nahal!</h1><button onclick="launch(1)">Open your letters　→</button><div class=giftInfo></div>';$('.giftInfo').textContent=window.giftMessage||'Loading your gift…'}
function mail(i=0){
 if(!notes.length){panel.textContent='Your mailbox is empty for now.';return}
 earn(0)
 panel.innerHTML='<small></small><blockquote></blockquote><p></p><button>← Prev</button> <button>Next →</button>'
 $('small').textContent=(live?'LETTER':'SAMPLE LETTER')+' '+(i+1)+' / '+notes.length
 $('blockquote').textContent=notes[i].message
 const box=document.createElement('button')
 box.className='sender'
 function reveal(open){
 box.textContent=open?'♥ '+notes[i].name:'▨  Reveal sender'
 box.setAttribute('aria-expanded',String(open))
 box.onclick=()=>reveal(!open)
 }
 reveal(false)
 $('p').append(box)
 panel.querySelectorAll(':scope > button').forEach((b,j)=>b.onclick=()=>mail((i+notes.length+(j?1:-1))%notes.length))
}
function terminal(){
 panel.innerHTML='<pre></pre><form><input aria-label="Command" placeholder="$ type a command" autocomplete=off></form><br><button>fact</button> <button>party</button> <button>love</button>'
 let i=0
 function run(c){
 if(c==="meow"){earn(4);launch(7,true);return}
 let result=c==='fact'?facts[i++%facts.length]:c==='party'?'Discord • 23 Dec • 8 PM IST':c==='love'?'♥ You’re the reason everyone showed up.':c==='clear'?'':'Try fact, party, love or clear.'
 $('pre').textContent='nahal@birthday:~ $ '+c+'\n\n'+result
 }
 $('form').onsubmit=e=>{e.preventDefault();run($('input').value.trim().toLowerCase());$('input').value=''}
 panel.querySelectorAll('button').forEach(b=>b.onclick=()=>run(b.textContent));run('fact')
}
function game(){
 panel.innerHTML='<p>Match the six pairs • <span id=count>0</span> moves</p><div id=grid></div>'
 let first,busy=false,moves=0,pairs=0
 for(let symbol of [...'♥★♫☾☀◆♥★♫☾☀◆'].sort(()=>Math.random()-.5)){
 let b=document.createElement('button');b.textContent='?';$('#grid').append(b)
 b.onclick=()=>{
 if(busy||b.textContent!=='?')return
 b.textContent=symbol
 if(!first){first=b;return}
 $('#count').textContent=++moves
 if(first.textContent===symbol){first.style.background=b.style.background='#a7c7b6';first=null;if(++pairs===6)earn(1);if(pairs===6)panel.innerHTML='<h1>You win!</h1><p>Six pairs in '+moves+' moves.</p><button onclick="launch(3)">Make a wish</button> <button onclick="launch(2,true)">Replay</button>'}
 else{busy=true;setTimeout(()=>{first.textContent=b.textContent='?';first=null;busy=false},700)}
 }
 }
}
function wish(){
 panel.innerHTML='<h1>Make a wish</h1><img src=cake.svg alt="Birthday cake"><p>Keep it to yourself, Nahal.</p><button>Send it to the stars</button>'
 $('section button').onclick=()=>{
 earn(2)
 panel.innerHTML='<h1>Wish sent ✦</h1><blockquote>May the next year give you more nights you wish would never end.</blockquote>'
 for(let i=0;i<60;i++){let star=document.createElement('b');star.textContent='✦';star.style='position:fixed;pointer-events:none;left:'+Math.random()*100+'%;bottom:0';document.body.append(star);star.animate([{transform:'translateY(0)'},{transform:'translateY(-100vh)',opacity:0}],1200+Math.random()*1800).onfinish=()=>star.remove()}
 }
}
let lines=[]
if(live)lines=collection.quotes
const badges=[
 ['Inbox zero effort','Open a birthday letter.'],
 ['RAM upgrade','Match all six pairs.'],
 ['Cloud storage','Send a wish to the stars.'],
 ['Out of context','Read through the quote collection.'],
 ['Root access, courtesy of a cat','Crack the secret folder.'],
 ['Birthday detective','Unlock the two secret files.'],['Tech support','Clear twelve birthday errors.'],
 ['All hail COMAC','Land ten COMAC jets.'],['Frequent flyer','Discover all three Gate 23 endings.']
]
 
function key(){return live?'nahal.earned':'demo.earned'}
const unlocked=new Set()
function has(i){
 try{return localStorage.getItem(key()+(i===5?'hack':i))==='1'||unlocked.has(key()+(i===5?'hack':i))}
 catch{return unlocked.has(key()+(i===5?'hack':i))}
}
function earn(i){
 if(has(i))return
 unlocked.add(key()+(i===5?'hack':i))
 try{localStorage.setItem(key()+(i===5?'hack':i),'1')}catch{}
 $('output').textContent='★ Unlocked · '+badges[i][0]
 clearTimeout(window.badgeTimer)
 window.badgeTimer=setTimeout(()=>$('output').textContent='',2500)
}
function awards(){
 panel.innerHTML='<small>ACHIEVEMENTS　'+badges.filter((_,i)=>has(i)).length+' / 9</small>'+badges.map(([name,hint],i)=>'<div class="badge '+(has(i)?'won':'')+'"><strong>'+(has(i)?'★':'☆')+'　'+name+'</strong><br>'+hint+'</div>').join('')
}
function quotes(i=0){
 if(!lines.length){panel.textContent='No quotes saved yet.';return}
 panel.innerHTML='<small></small><h2>Nahal’s greatest hits</h2><blockquote></blockquote><button>← Prev</button> <button>Next →</button>'
 $('small').textContent=(live?'QUOTE':'SAMPLE QUOTE')+' '+(i+1)+' / '+lines.length
 $('blockquote').textContent=lines[i]
 panel.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>quotes((i+lines.length+(j?1:-1))%lines.length))
 if(i===lines.length-1)earn(3)
}
function secret(){
 if(has(4)){
 panel.innerHTML='<small>♥　SECRET FOLDER　/　NAHAL ONLY</small><h2>birthday_cheats.txt</h2><pre>+1   extra slice of cake\n+99  vetoes on embarrassing photos\n∞    “it’s my birthday” excuses</pre><button>Open one_more_thing.txt</button>'
 $('section button').onclick=()=>{panel.innerHTML='<small>one_more_thing.txt</small><blockquote>Even on the days when there’s no cake, no countdown and no party, I’m glad you’re here, Nahal. ♥</blockquote><button onclick="launch(7,true)">← Folder</button>'}
 return
 }
 panel.innerHTML='<small>SECRET FOLDER　/　LOCKED</small><pre class="cat"> /\\_/\\\n( o.o )\n > ^ <</pre><p>The guard only speaks cat.<br>What sound does a cat make?</p><form><input aria-label="Cat password" placeholder="Four letters…" autocomplete="off"><button>Unlock</button></form><p role="alert"></p>'
 $('form').onsubmit=e=>{
 e.preventDefault()
 if($('input').value.trim().toLowerCase()==='meow'){earn(4);secret()}
 else $('[role=alert]').textContent='Hint: m _ _ w'
 }
}
if(id===8)return hack(panel,earn,has)
if(id===9)return arcade(panel,earn)
if(id===10)return catchJets(panel,earn)
if(id===11)return gate23(panel,earn)
;[home,mail,game,wish,terminal,quotes,awards,secret][id]()
}
