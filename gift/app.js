const $=s=>document.querySelector(s), panel=$('section'),sky=$('canvas'),ctx=sky.getContext('2d')
function paint(){
 const w=sky.width=Math.ceil(innerWidth/3),h=sky.height=Math.ceil(innerHeight/3)
 for(let i=0;i<w*h/200;i++){
 let x=Math.random()*w,y=Math.random()*h
 ctx.fillStyle=['#a7bbd2','#f6c1d6','#d5c9e9'][i%3]
 ctx.fillRect(x,y,1,1)
 if(i%10===0){ctx.fillRect(x-1,y,3,1);ctx.fillRect(x,y-1,1,3)}
 }
 ;['#6e86a9','#26364a','#10151c'].forEach((color,i)=>{
 ctx.fillStyle=color
 for(let x=0;x<w;x+=3)ctx.fillRect(x,h*(.81+i*.075)+9*Math.sin(x/28+i)+4*Math.cos(x/9+i),3,h)
 })
}
onresize=paint;paint()
function tick(){$('time').textContent=new Date().toTimeString().slice(0,5)}
tick();setInterval(tick,10000)
let notes=[{name:'Sample 01',message:'I hope we’re still laughing about the same ridiculous jokes when we’re 80.'},{name:'Sample 02',message:'Nahal, save me a slice. The one with the most frosting. ♥'}],facts=['Your party starts at 8 PM IST on 23 December 2026.','Your invitation has a secret cat terminal.'],live=false
function home(){panel.innerHTML='<small>✦　PLAYER ONE　✦</small><img src=cake.svg alt="Pixel birthday cake"><h1>Happy birthday, Nahal!</h1><button onclick="mail()">Open your letters　→</button>'}
$('#home').onclick=home
function mail(i=0){
 if(!notes.length){panel.textContent='Your mailbox is empty for now.';return}
 earn(0)
 panel.innerHTML='<small></small><blockquote></blockquote><p></p><button>← Prev</button> <button>Next →</button>'
 $('small').textContent=(live?'LETTER':'SAMPLE LETTER')+' '+(i+1)+' / '+notes.length
 $('blockquote').textContent=notes[i].message
 $('p').textContent='♥ '+notes[i].name
 panel.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>mail((i+notes.length+(j?1:-1))%notes.length))
}
function terminal(){
 panel.innerHTML='<pre></pre><form><input aria-label="Command" placeholder="$ type a command" autocomplete=off></form><br><button>fact</button> <button>party</button> <button>love</button>'
 let i=0
 function run(c){
 if(c==="meow"){earn(4);secret();return}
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
 if(first.textContent===symbol){first.style.background=b.style.background='#a7c7b6';first=null;if(++pairs===6)earn(1);if(pairs===6)panel.innerHTML='<h1>You win!</h1><p>Six pairs in '+moves+' moves.</p><button onclick="wish()">Make a wish</button> <button onclick="game()">Replay</button>'}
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
;[mail,game,terminal,wish].forEach((fn,i)=>{let b=document.createElement('button');b.textContent=['✉ Letters','◆ Match','>_ Terminal','✦ Wish'][i];b.onclick=()=>fn();$('nav').append(b)})
home()
let lines=['“One last game.” — three games ago','“I’m on my way.” — still looking for socks','“Can you hear me?” — on mute']
const badges=[
 ['Inbox zero effort','Open a birthday letter.'],
 ['RAM upgrade','Match all six pairs.'],
 ['Cloud storage','Send a wish to the stars.'],
 ['Out of context','Read through the quote collection.'],
 ['Root access, courtesy of a cat','Crack the secret folder.']
]
let timer
function key(){return live?'nahal.earned':'demo.earned'}
const unlocked=new Set()
function has(i){
 try{return localStorage.getItem(key()+i)==='1'||unlocked.has(key()+i)}
 catch{return unlocked.has(key()+i)}
}
function earn(i){
 if(has(i))return
 unlocked.add(key()+i)
 try{localStorage.setItem(key()+i,'1')}catch{}
 $('output').textContent='★ Unlocked · '+badges[i][0]
 clearTimeout(timer)
 timer=setTimeout(()=>$('output').textContent='',2500)
}
function awards(){
 panel.innerHTML='<small>ACHIEVEMENTS　'+badges.filter((_,i)=>has(i)).length+' / 5</small>'+badges.map(([name,hint],i)=>'<div class="badge '+(has(i)?'won':'')+'"><strong>'+(has(i)?'★':'☆')+'　'+name+'</strong><br>'+hint+'</div>').join('')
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
 $('section button').onclick=()=>{panel.innerHTML='<small>one_more_thing.txt</small><blockquote>Even on the days when there’s no cake, no countdown and no party, I’m glad you’re here, Nahal. ♥</blockquote><button onclick="secret()">← Folder</button>'}
 return
 }
 panel.innerHTML='<small>SECRET FOLDER　/　LOCKED</small><pre class="cat"> /\\_/\\\n( o.o )\n > ^ <</pre><p>The guard only speaks cat.<br>What sound does a cat make?</p><form><input aria-label="Cat password" placeholder="Four letters…" autocomplete="off"><button>Unlock</button></form><p role="alert"></p>'
 $('form').onsubmit=e=>{
 e.preventDefault()
 if($('input').value.trim().toLowerCase()==='meow'){earn(4);secret()}
 else $('[role=alert]').textContent='Hint: m _ _ w'
 }
}
document.querySelector('footer').textContent='Preview • Sample letters and quotes'
