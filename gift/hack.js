function hack(panel,earn,has){
 const stages=[
 ['Find your location','nahal@linux:~$ ___\n/home/nahal','Which command prints the full path of your current directory?',['pwd'],'Use the initials of print working directory.'],
 ['Look around','nahal@linux:~$ ___\nMusic/   Documents/   secret/','Which two-letter command lists the files and folders here?',['ls'],'Take the first and third letters of list.'],
 ['Enter the secret folder','nahal@linux:~$ ___\nnahal@linux:~/secret$','What command moves you into the secret directory?',['cd secret','cd secret/','cd ./secret','cd ./secret/','cd ~/secret','cd ~/secret/','cd /home/nahal/secret','cd /home/nahal/secret/'],'Use the initials of change directory, a space, then the folder name.']
 ]
 const get=s=>panel.querySelector(s)
 function puzzle(i){
 const [title,log,question,answer,hint]=stages[i]
 panel.innerHTML='<small>HACK YOURSELF　 /　0'+(i+1)+' OF 03</small><h2>'+title+'</h2><pre>'+log+'</pre><p>'+question+'</p><form><input aria-label="Answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="$ enter command" required><button>Enter ↵</button> <button type="button">Hint</button></form><div role="status"></div>'
 get('button[type]').onclick=()=>get('[role]').textContent=hint
 get('form').onsubmit=e=>{
 e.preventDefault()
 if(!answer.includes(get('input').value.trim().replace(/\s+/g,' '))){get('[role]').textContent='Try lowercase commands or use Hint.';get('input').select();return}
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
