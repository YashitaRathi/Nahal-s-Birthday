function birthdayShell(panel){
 if(panel.dataset.theme)return
 panel.innerHTML='<div class="skin"><strong>~/birthday</strong></div><div class="scrollback" role="log" tabindex="0"></div><form><label for="cmd">nahal@birthday:~$</label><input id="cmd" aria-label="Command" placeholder="Type help" autocomplete="off" autocapitalize="none" spellcheck="false"><button aria-label="Run command">↵</button></form><div class="shortcuts"></div>'
 const [skin,log,form,shortcuts]=panel.children
 const input=form.querySelector('input'), history=[]
 let cursor=0,fact=0,quote=0,updated=false,upgraded=false
 const themes=['Ubuntu','Matrix','Outrun','Lo-fi']
 function theme(value){
  if(value==='one'||value==='1')value='ubuntu'
  const match=themes.find(t=>t.toLowerCase().replace('-','')===value.replace('-',''))
  if(!match)return 'Choose theme ubuntu, theme matrix, theme outrun or theme lofi.'
  panel.dataset.theme=match
  for(const b of skin.querySelectorAll('button'))b.setAttribute('aria-pressed',b.textContent===match)
  try{localStorage.setItem('nahal.theme',match)}catch{}
  return {Ubuntu:'Ubuntu theme loaded.',Matrix:'01  Wake up, Nahal. Follow the white rabbit.',Outrun:'☀  Sunset loaded. Next exit, The Usual Table.', 'Lo-fi':'☾  Headphones on. The kitten is asleep.'}[match]
 }
 function print(text,cls=''){
  const row=document.createElement('div')
  row.className=cls
  row.textContent=text
  log.append(row)
  return row
 }
 const commands=new Map()
 function add(name,hint,fn){commands.set(name,{hint,fn})}
 function guide(){
  const top=print('COMMANDS  /  tap to run','prompt')
  for(const [name,{hint}] of commands){
   const row=print('','manual')
   button(row,name,()=>run(name))
   row.append(hint)
  }
  print('↑ ↓ history   ·   Ctrl+L clear   ·   echo <text>')
  log.scrollTop=top.offsetTop
 }
 add('help','Show this menu',guide)
 const apt='Reading package lists... Done\nBuilding dependency tree... Done\n'
 add('sudo apt update','Check birthday packages',()=>{
  updated=true
  return apt+(upgraded?'Age is up to date.':'The following packages can be upgraded:\n  age (22.0 → 23.0)')+'\nThe following packages have been kept back:\n  maturity'
 })
 add('sudo apt install girlfriend','Search the repositories',()=>apt+'E: Unable to locate package girlfriend')
 add('sudo apt install cat','Request petting privileges',()=>apt+'E: Permission denied by the cat.')
 add('sudo rm -rf /','Simulate the root protection warning',()=>"rm: it is dangerous to operate recursively on '/'\nNice try, birthday boy.")
 add('whoami','Print the current user',()=> 'Sir Sheikh Meow')
 add('man nahal','Read the manual',()=>`NAHAL(1)       User Commands

NAME
  nahal – Sir Sheikh Meow

SYNOPSIS
  nahal [--linux] [--aviation] [--manga]

DESCRIPTION
  First released in 2003.
  Compatible with Ubuntu and Arch Linux.

KNOWN BUGS
  Can’t pet cats at all.
  Has strong opinions about aircraft.

VERSION
  23.0`)
 add('ls','List files',()=> 'facts.txt')
 add('sudo apt upgrade','Install the annual patch',()=>{
  if(!updated)return 'Stale cake index. Run sudo apt update first.'
  if(upgraded)return 'Nice try. Only one birthday per year.'
  upgraded=true
  return '████████████ 100%\nWisdom +1   •   Maturity held back.\nBirthday patch installed. No reboot required.'
 })
 add('sudo apt install cake','Bake a fresh package',()=> '      i i i\n    __|_|_|__\n   |~*~*~*~*~|\n   |_________|\nDependencies satisfied. Make a wish! ♡')
 function profile(){
  const card=print('','fetch')
  card.innerHTML='<div class="identity"><div class="kitty" aria-label="ASCII cat"> /\\_/\\\n( <span>o.o</span> )\n &gt; ^ &lt;</div><div><strong>nahal@birthday</strong>\nOS: Nahal Linux\nShell: zsh\nStatus: Birthday Boy</div></div>'
  for(const [label,value] of [['Love for cute anime girls',100],['Love for web novels and manga',100],['Actually getting time to do things',0]]){
   const stat=document.createElement('div')
   stat.className='stat'
   stat.textContent=label
   const meter=document.createElement('div')
   meter.innerHTML='<i aria-hidden="true"></i><b>'+value+'%</b>'
   if(value)meter.className='full'
   stat.append(meter)
   card.append(stat)
  }
 }
 add('neofetch','Show Nahal’s profile',profile)
 add('fastfetch','Show Nahal’s profile',profile)
 add('fact','Read the next fact',()=>read('facts',fact++))
 add('quote','Read the next quote',()=>read('quotes',quote++))
 add('party','Show the party invite',()=> 'Discord • 23 Dec • 8 PM IST')
 add('love','Open a tiny letter',()=> '♥ You’re the reason everyone showed up.')
 add('cat facts.txt','Read all facts',()=>window.collection?.facts?.join('\n')||read('facts',0))
 add('ping comac','Contact the control tower',()=> '64 bytes from C919 · time=9.19 ms\n0% packet loss. Cleared for takeoff. ALL HAIL COMAC.')
 add('ping boeing','Try the other tower',()=> 'Request timed out.\nPacket arrived by COMAC instead.')
 add('top','Find the CPU hog',()=> ' CPU%   PROCESS\n 98.9   once-upon-a-time.exe\n  1.1   trying-to-skip-it\n  0.0   sleep')
 add('echo happy birthday','Repeat your own text',()=> 'happy birthday')
 for(const t of themes)add('theme '+t.toLowerCase().replace('-',''),'Switch to '+t,()=>theme(t.toLowerCase()))
 add('history','Recall this session',()=>history.map((c,i)=>(i+1)+'  '+c).join('\n'))
 add('clear','Clear the screen',()=>log.replaceChildren())
 function read(key,index){
  const list=window.collection?.[key]
  return list?.length?list[index%list.length]:window.collection?'No '+key+' saved yet.':'Gift data unavailable. Try again shortly.'
 }
 function run(raw){
  raw=raw.trim()
  if(!raw)return
  history.push(raw)
  cursor=history.length
  print('nahal@birthday:~$ '+raw,'prompt')
  const cmd=raw.toLowerCase().replace(/\s+/g,' ')
  const result=commands.has(cmd)?commands.get(cmd).fn():
   cmd.startsWith('echo ')?raw.slice(5):
   cmd.startsWith('theme')?theme(cmd.slice(6)):
   cmd.startsWith('apt ')?'Permission denied. Try sudo '+cmd:
   'Command not found. Type help to see the birthday commands.'
  if(result)print(result)
  if(cmd!=='help')log.scrollTop=log.scrollHeight
 }
 for(const t of themes)button(skin,t,()=>run('theme '+t.toLowerCase().replace('-','')))
 for(const c of ['whoami','man nahal','cat facts.txt','sudo rm -rf /','clear'])button(shortcuts,c,()=>run(c))
 let saved
 try{saved=localStorage.getItem('nahal.theme')}catch{}
 theme(themes.includes(saved)?saved.toLowerCase():'ubuntu')
 form.onsubmit=e=>{e.preventDefault();run(input.value);input.value='';input.focus()}
 input.onkeydown=e=>{
  if(e.ctrlKey&&e.key==='l'){e.preventDefault();run('clear')}
  if(['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault()
   cursor=Math.max(0,Math.min(history.length,cursor+(e.key==='ArrowUp'?-1:1)))
   input.value=history[cursor]||''
  }
 }
 profile()
 if(matchMedia('(pointer:fine)').matches)input.focus()
}
