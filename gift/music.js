const radio=(()=>{
 const ids=['6nVACH6a27eOWiumAJhDWS','25r7pEf31viAbsoVHC6bQ4']
 const labels=['Nujabes · Modal Soul','Jeremy Soule · Skyrim']
 let index=0,controller,ready=false,requested=false,playing=false,stream,link,tabs,fallback=false
 function state(active){
 playing=active
 const sound=document.querySelector('#sound')
 sound.textContent=active?'♫ Ⅱ':'♫ ▶'
 sound.title=active?'Pause music':'Play Night Radio'
 }
 function direct(){
 fallback=true
 const frame=document.createElement('iframe')
 frame.src='https://open.spotify.com/embed/album/'+ids[index]
 frame.title=labels[index]
 frame.height='352'
 frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
 stream.replaceChildren(frame)
 }
 function choose(n){
 index=n
 tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(n===i)))
 link.href='https://open.spotify.com/album/'+ids[n]
 link.textContent=labels[n]+' ↗ Spotify'
 if(fallback)return direct()
 if(controller){
 controller.pause()
 state(false)
 requested=true
 controller.loadUri('spotify:album:'+ids[n])
 controller.play()
 }
 }
 function open(panel){
 panel.className='radio'
 panel.innerHTML='<div class="sides"><button>A · Nujabes</button><button>B · Skyrim</button></div><div class="stream"><div>Loading Spotify…</div></div><a target="_blank" rel="noopener noreferrer"></a>'
 stream=panel.querySelector('.stream');link=panel.querySelector('a');tabs=panel.querySelectorAll('button')
 tabs.forEach((tab,n)=>tab.onclick=()=>{if(n!==index)choose(n)})
 choose(0)
 window.onSpotifyIframeApiReady=api=>{
 if(fallback)return
 api.createController(stream.firstChild,{width:'100%',height:352,uri:'spotify:album:'+ids[index]},c=>{
 controller=c
 c.addListener('ready',()=>{
 ready=true
 if(requested){requested=false;c.play()}
 })
 c.addListener('playback_update',event=>{
 state(!event.data.isPaused)
 if(playing)requested=false
 })
 })
 }
 const sdk=document.createElement('script')
 sdk.src='https://open.spotify.com/embed/iframe-api/v1'
 sdk.onerror=direct
 document.head.append(sdk)
 setTimeout(()=>{if(!controller&&!fallback)direct()},8000)
 }
 function login(prompt=false){
 if(prompt)setTimeout(()=>{
 if(!playing&&!document.querySelector('#off').open){
 const notice=document.querySelector('output')
 if(!notice.textContent){
 const action=document.createElement('button')
 action.textContent='♫ Open Night Radio to play Spotify'
 action.onclick=()=>{notice.replaceChildren();toggle()}
 notice.style.pointerEvents='auto'
 notice.append(action)
 setTimeout(()=>{action.remove();notice.style.pointerEvents=''},6500)
 }
 }
 },3500)
 requested=true
 if(ready){requested=false;controller.play()}
 }
 function toggle(){
 if(playing)stop()
 else{launch(12);login()}
 }
 function stop(){
 requested=false
 controller?.pause()
 if(fallback)direct()
 state(false)
 }
 return {open,login,toggle,stop}
})()
