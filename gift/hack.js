function hack(panel,earn,has){
 const pick=values=>values[Math.floor(Math.random()*values.length)]
 const code=pick([3,5,9,11])
 const blocks=pick([24,40,56,72])
 const quota=pick([125000,175000,225000,275000])
 const stages=[
 ['The missing log', 'bash$ { echo A; echo B >&2; echo C >&3; } 3>&1 1>cake.log 2>&3 3>&1',
 'What goes to the terminal, then to cake.log? Give two groups of letters separated by a space. Ignore newlines.',
 ['B AC'],'Trace the redirects left to right. Duplicating a descriptor copies its current destination.'],
 ['False success', 'set -o pipefail\n(exit 7) | (exit '+code+') | true\necho "$?" "${PIPESTATUS[@]}"',
 'What four numbers does Bash print, in order? Use spaces.',
 [code+' 7 '+code+' 0'],'The pipeline status and the three individual statuses are expanded before echo runs.'],
 ['Inherited permissions','umask 077\n# Directory default ACL\nuser::rwx\nuser:nahal:rwx\ngroup::r-x\nmask::rwx\nother::---\n# A different user creates a new file\nopen("gift", O_CREAT|O_WRONLY, 0640)',
 'What effective permissions does the named user nahal get? Use three characters, like rwx.',
 ['r--'],'With a default ACL, the requested group mode limits the inherited ACL mask.'],
 ['Vanishing disk space',' # ext4 · 4 KiB filesystem blocks\n # stat output: inode links size blocks (%b)\n a.jpg  721  2  8388608  '+blocks+'\n b.jpg  721  2  8388608  '+blocks+'\n # A viewer holds a.jpg open.\n # Both names are unlinked.',
 'How many KiB of file allocation remain pinned now and after the last close? Assume no other references. Enter two numbers.',
 [blocks/2+' 0'],'Count unique inodes. GNU stat %b uses 512-byte units here, even for sparse files.'],
 ['The throttled renderer','cgroup v2 · CPU-bound workers\nparent/cpu.max    '+quota+' 100000\nchild/cpu.max     180000 50000\nchild/cpuset.cpus.effective  0-2,6\nworkers: 8   siblings: idle',
 'At most how many CPU-seconds can this child use over 20 seconds aligned to both periods? Assume no bursts or quota carryover.',
 [String(quota/5000)],'Compare both quota-to-period ratios with the allowed CPU count. The tightest ceiling wins.']
 ]
 const extraHints=[
 'After 2>&3, stderr still points to the terminal. The final 3>&1 sends descriptor 3 to the same file as stdout. Group the letters in execution order.',
 'Start with the rightmost nonzero status. Then list each command’s status left to right, including the zero from true.',
 'The middle digit of 0640 is 4. Intersect that read-only mask with rwx, using a dash for each missing permission.',
 'Both names share inode 721. Divide '+blocks+' by two for KiB. Once the last handle closes, no allocation remains pinned.',
 'The child allows 3.6 CPUs and the CPU set allows 4. The parent is tighter. Divide '+quota+' by 100000, then multiply by 20.'
 ]
 const get=s=>panel.querySelector(s)
 function puzzle(i){
 const [title,log,question,answer,hint]=stages[i]
 panel.innerHTML='<small>EXPERT　 /　0'+(i+1)+' OF 05</small><h2>'+title+'</h2><pre></pre><p>'+question+'</p><form><input aria-label="Answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="$ answer" required><button>Enter ↵</button> <button type="button">Hint 1</button> <button type="button" hidden>Hint 2</button></form><div role="status"></div>'
 get('pre').textContent=log
 panel.scrollTop=0
 let misses=0
 const [first,second]=panel.querySelectorAll('button[type]')
 function show(text){
 get('[role]').textContent=text
 get('[role]').scrollIntoView({block:'nearest'})
 }
 first.onclick=()=>show(hint)
 second.onclick=()=>show('Hint 2 · '+extraHints[i])
 get('form').onsubmit=e=>{
 e.preventDefault()
 const value=get('input').value.trim().replace(/\s+/g,' ')
 if(!value)return
 if(!answer.includes(value)){
 get('input').select()
 if(++misses>=3){
 second.hidden=false
 second.click()
 }else show('Try again. Hint 2 unlocks after '+(3-misses)+' more '+(misses===1?'misses.':'miss.'))
 return
 }
 beep()
 if(i<stages.length-1)return puzzle(i+1)
 earn(5);localStorage.setItem('linuxExpert.v1','yes');gallery(0)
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
 if(has(5)&&localStorage.getItem("linuxExpert.v1"))gallery(0);else puzzle(0)
}
