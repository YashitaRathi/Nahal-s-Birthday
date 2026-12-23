function hack(panel,earn,has){
 const stages=[
 ['Identify the user','/home/nahal/secret/','Whose home folder is this?','nahal','Use the name between the slashes after home.'],
 ['Restore the launch date','boot.log  •  23 DEC','Enter day and month as DDMM.','2312','December is month 12.'],
 ['Recover the file key','Candle.log   Archive.zip   Kernel.sys   Echo.txt','Join the first letter of each filename.','cake','It usually comes with candles.']
 ]
 const get=s=>panel.querySelector(s)
 function puzzle(i){
 const [title,log,question,answer,hint]=stages[i]
 panel.innerHTML='<small>HACK YOURSELF　 /　0'+(i+1)+' OF 03</small><h2>'+title+'</h2><pre>nahal@linux:~ $ inspect\n'+log+'</pre><p>'+question+'</p><form><input aria-label="Answer" autocomplete="off" placeholder="$ enter answer" required><button>Enter ↵</button> <button type="button">Hint</button></form><div role="status"></div>'
 get('button[type]').onclick=()=>get('[role]').textContent=hint
 get('form').onsubmit=e=>{
 e.preventDefault()
 if(get('input').value.trim().toLowerCase()!==answer){get('[role]').textContent='Access denied. Try again or use Hint.';get('input').select();return}
 beep()
 if(i<2)return puzzle(i+1)
 earn(5);gallery(0)
 }
 }
 function gallery(i){
 const files=window.collection?.pictures||[]
 panel.innerHTML='<small>ACCESS GRANTED　 /　secret_0'+(i+1)+'.jpg</small><div class="photo"></div><button>Open file 0'+(2-i)+'</button> <button>Replay</button>'
 if(files.length===2){
 const img=new Image();img.alt='Secret photo '+(i+1);img.src=files[i]
 get('.photo').append(img)
 }else get('.photo').textContent=window.collection?'Two photos waiting for the host to upload.':window.giftMessage
 get('button').onclick=()=>gallery(1-i)
 get('button:last-child').onclick=()=>puzzle(0)
 }
 if(has(5))gallery(0);else puzzle(0)
}
