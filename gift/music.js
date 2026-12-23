const radio=(()=>{
 const titles=['Midnight Login','Window Seat','Rooftop at Dusk','One More Chapter']
 const apps=['After hours','Rainy day','Chillhop','Moonlight']
 let ctx,master,meter,deck,ui,repeat=false,playing=false,index=0,restore=false,error='',timer,volume=.32
 const bins=new Uint8Array(128)
 function init(){
 if(!ctx){
 ctx=new AudioContext()
 master=ctx.createGain();master.gain.value=volume
 meter=ctx.createAnalyser();meter.fftSize=256
 meter.connect(master);master.connect(ctx.destination)
 }
 if(ctx.state==='suspended')ctx.resume()
 }
 function fade(d,value){
 const t=ctx.currentTime
 d.gain.gain.cancelScheduledValues(t)
 d.gain.gain.setTargetAtTime(value,t,.14)
 }
 function retire(d){
 if(!d)return
 fade(d,0)
 setTimeout(()=>{d.song.pause();d.src.disconnect();d.gain.disconnect()},800)
 }
 function update(){
 const sound=document.querySelector('#sound')
 sound.textContent=playing?'♫ Ⅱ':'♫ ▶'
 sound.title=playing?'Pause music':'Play music'
 if(!ui?.isConnected)return
 ui.classList.toggle('spinning',playing)
 const find=s=>ui.querySelector(s)
 find('h2').textContent=titles[index]
 find('small').textContent=error||('0'+(index+1)+' / '+apps[index])
 find('.play').textContent=playing?'Ⅱ Pause':'▶ Play'
 find('.repeat').textContent=repeat?'↻ One':'↻ All'
 find('select').value=index
 const song=deck?.song
 const duration=song?.duration||0,time=song?.currentTime||0
 find('.seek').value=duration?time/duration*1000:0
 const fmt=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')
 find('.times').textContent=fmt(time)+' / '+fmt(duration)
 }
 function start(n){
 index=(n+titles.length)%titles.length;error=''
 init()
 if(deck?.id!==index){
 retire(deck)
 const song=new Audio('lofi/'+(index+1)+'.mp3')
 const src=ctx.createMediaElementSource(song),gain=ctx.createGain()
 src.connect(gain);gain.connect(meter);gain.gain.value=0
 deck={id:index,song,src,gain}
 song.onended=()=>{
 if(deck?.song!==song||!playing)return
 start(index+1)
 }
 song.ontimeupdate=song.onloadedmetadata=update
 }
 const d=deck
 d.song.loop=repeat
 playing=true;fade(d,1)
 d.song.play().catch(e=>{
 if(deck!==d||e.name==='AbortError')return
 playing=false;error='Playback failed · press Play to retry';deck=null;retire(d);update()
 })
 update()
 }
 function toggle(){
 if(!playing)return start(index)
 playing=false;deck.song.pause();update()
 }
 function choose(n){start(n)}
 function open(panel){
 ui=panel;ui.className='player'
 ui.innerHTML='<img class="cover" src="lofi.webp?v=21" alt="Girl in pink headphones beside a sleeping kitten and a pixel birthday cake"><div class="album"><img src="record.svg?v=19" alt=""><div><small></small><h2></h2><div class="bars"></div></div></div><select aria-label="Choose a track"></select><input class="seek" type="range" min="0" max="1000" aria-label="Seek"><div class="times"></div><div class="controls"><button aria-label="Previous track">◀</button><button class="play"></button><button aria-label="Next track">▶</button></div><div class="options"><button class="repeat" title="Repeat one or play through the album"></button><label>Vol <input type="range" min="0" max="100"></label></div>'
 const select=ui.querySelector('select')
 titles.forEach((s,i)=>select.add(new Option('0'+(i+1)+'　'+s,i)))
 select.onchange=()=>choose(Number(select.value))
 const [prev,play,next,loop]=ui.querySelectorAll('button')
 prev.onclick=()=>choose(index-1);next.onclick=()=>choose(index+1);play.onclick=toggle
 loop.onclick=()=>{repeat=!repeat;if(deck)deck.song.loop=repeat;update()}
 const [seek,vol]=ui.querySelectorAll('input')
 vol.value=volume*100
 vol.oninput=()=>{volume=vol.value/100;if(master)master.gain.setTargetAtTime(volume,ctx.currentTime,.02)}
 seek.oninput=()=>{if(deck?.song.duration)deck.song.currentTime=deck.song.duration*seek.value/1000}
 const bars=Array.from({length:24},()=>ui.querySelector('.bars').appendChild(document.createElement('i')))
 clearInterval(timer)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>{
 if(!panel.isConnected)return clearInterval(timer)
 if(!panel.offsetWidth)return
 if(playing)meter.getByteFrequencyData(bins)
 bars.forEach((bar,i)=>bar.style.height=(playing?3+bins[i]*.11:3)+'px')
 },80)
 update()
 }
 return {open,toggle,login:()=>start(0),
 stop(){restore=playing;if(playing)toggle()},
 wake(){if(restore&&!playing)start(index);restore=false}}
})()
