const projects = [
 {
  name:'iReport', type:'Emergency reporting',
  summary:'Three connected apps for reporting emergencies, dispatching teams and documenting the response in Camarines Norte.',
  id:'work', tools:'React Native · Electron · Android · FastAPI',
  visual:'<img class="console" src="assets/ireport.png" alt=""><img class="device resident" src="assets/citizen-agent-k-chat.png" alt=""><img class="device responder" src="assets/responder-dashboard.png" alt="">',
  description:'Our capstone for Camarines Norte connects three apps. Residents report incidents by phone. Dispatchers review Agent K’s notes and assign a team from the desktop console. Responders file their reports in the Android app.',
  stack:'React Native · Electron · TypeScript · Java · Kotlin · Python · FastAPI · Supabase · SQLite',
  repo:'ireport-platform', action:'Browse all 7 images', gallery:true
 },
 {
  id:'basabuddy', name:'BasaBuddy', type:'Filipino reading app',
  summary:'An Android app that helps students practice reading comprehension with Filipino stories and quizzes.',
  tools:'JavaScript · Capacitor · Supabase',
  description:'Readers can read or listen to a story in Filipino, answer questions and retry the ones they missed. The app tracks progress across lessons and awards badges along the way.',
  stack:'JavaScript · HTML · CSS · Capacitor · Supabase · SQL',
  visual:'<img class="device" src="assets/basa-welcome.webp" alt=""><video class="device" width="390" height="844" muted playsinline loop preload="none" poster="assets/basa-map.webp" data-src="basa-lesson.mp4"></video>',
  demos:[
   {name:'Lesson & quiz', file:'basa-lesson.mp4', poster:'basa-read.webp'},
   {name:'Progress & rewards', file:'basa-progress.mp4', poster:'basa-result.webp'}
  ],
  screens:[
   ['basa-welcome.webp','BasaBuddy','Welcome','The opening screen for students.'],
   ['basa-map.webp','Lessons','Day one','Daily goals and the first reading lesson in guest mode.'],
   ['basa-read.webp','Reading','Ang Binhi ng Pangarap','Read along or tap Pakinggan to listen to the story.'],
   ['basa-correct.webp','Quiz','Answer feedback','The app checks each answer and shows the points earned.'],
   ['basa-result.webp','Quiz','Lesson results','A guest session showing the option to retry missed questions.'],
   ['basa-profile.webp','Profile','Reading progress','The guest profile shows the reading level, points and streak.'],
   ['basa-rewards.webp','Rewards','Badge shop','Readers can spend their points on badges.']
  ]
 },
 {
  id:'studio', name:'Studio', type:'Android media editor',
  summary:'An offline editor for cutting video, adding captions and laying out photo stories on Android.',
  description:'Studio brings video, audio and photo editing into one Android app. Trim a clip on the timeline or arrange photos across a carousel, then export directly on the device.',
  tools:'Kotlin · Jetpack Compose · Media3',
  stack:'Kotlin · Jetpack Compose · Media3 · FFmpegKit · WebView',
  visual:'<img class="device" src="assets/studio-story.png" alt=""><img class="device" src="assets/studio-video.png" alt=""><img class="device" src="assets/studio-templates.png" alt="">',
  screens:[
   ['studio-video.png','Video editor','Trim a clip','Set the start and end points on the timeline before exporting.'],
   ['studio-story.png','Stories','Motion settings','Adjust the duration and motion of a photo story.'],
   ['studio-templates.png','Social Studio','Template browser','Choose a layout to start a social carousel.']
  ]
 },
 {
  id:'island', name:'Island Mysteries', type:'Exploration game',
  summary:'Explore a remote island, piece together clues and find a way off the beach in a first-person survival game.',
  description:'A team game project built in Unreal Engine 5. Players explore the coast and forest, collect supplies and track clues in a journal.',
  tools:'Unreal Engine 5 · C++ · Blueprints',
  stack:'Unreal Engine 5.6 · C++ · Blueprints · UMG',
  visual:'<video muted playsinline loop preload="none" poster="assets/island.jpg" data-src="island.mp4"></video><img class="menu-still" src="assets/island-menu.webp" alt="">',
  preview:'<video controls playsinline muted poster="assets/island.jpg" src="assets/island.mp4"></video><figcaption>Island flyover · 24 seconds</figcaption>',
  screens:[
   ['island-menu.webp','Island Mysteries','Main menu','The title screen overlooks a cabin in the forest.'],
   ['island-forest.png','Island Mysteries','Forest','A first-person view of the forest in Unreal Engine.']
  ]
 },
 {
  id:'invenova', name:'Invenova', type:'Retail inventory',
  summary:'A stock tracker for small stores. Follow each delivery by batch, flag upcoming expiry dates and trace stock changes.',
  description:'Store staff can see what came in, what sold and which batches are close to expiry. The system calculates stock from recorded movements so staff can trace a discrepancy back to a specific entry.',
  tools:'Node.js · SQLite · Android WebView',
  stack:'JavaScript · Node.js · SQLite · HTML · CSS · Android WebView',
  visual:'<img class="inventory" src="assets/dashboard-overview.jpg" alt="">',
  screens:[
   ['dashboard-overview.jpg','Invenova','Store overview','Stock and expiry totals for a demo store.'],
   ['alerts-low-stock.png','Invenova','Low stock','Review items that need reordering.'],
   ['stock-activity-30d.png','Invenova','Stock activity','Monitor activity across the last 30 days.'],
   ['recent-movements-7d.png','Invenova','Recent movements','Review individual stock changes for the week.']
  ]
 },
 {
  name:'Social Peek', sample:'peek.jpg', movie:'peek-demo.mp4', type:'Browser extension',
  summary:'Press and hold to preview chats and stories.',
  description:'Press and hold to preview a Messenger conversation or a story on Facebook or Instagram. Release to go back to browsing.',
  stack:'JavaScript · Manifest V3 · HTML · CSS',
  preview:'<video aria-label="Social Peek preview demo" controls muted playsinline preload="metadata" src="assets/peek-demo.mp4#t=7"></video>',
  repo:'social-peek', action:'View demo', url:'https://ochna001.github.io/social-peek/#demo'
 },
 {
  name:'University Timetabling Optimizer', sample:'timetable.webp', movie:'timetable.mp4', type:'Scheduling tool',
  summary:'Compare three solvers on the same class schedule.',
  description:'A desktop tool for building class schedules around room availability and student conflicts. I compared three solvers on the same scheduling problem. You can export a timetable to CSV or Excel.',
  stack:'Python · Tkinter · pandas · NumPy · OR-Tools CP-SAT · PuLP · HiGHS · CBC',
  preview:`<img src="assets/solvers.png" alt="Solve time comparison for 18 blocks and 50 courses"><table>
   <caption>IT-1A · Monday</caption>
   <thead><tr><th>Time</th><th>Class</th><th>Room</th></tr></thead>
   <tbody>
    <tr><td>08:00–09:00</td><td>IT 100</td><td>NB-101</td></tr>
    <tr><td>09:00–10:00</td><td>GEC 2</td><td>NB-301</td></tr>
    <tr><td>13:00–14:00</td><td>IT 101</td><td>NB-101</td></tr>
    <tr><td>16:00–17:00</td><td>GEC 1</td><td>NB-302</td></tr>
   </tbody>
  </table><figcaption>Sample schedule · CP-SAT export</figcaption>`,
  repo:'university-timetabling-optimizer', action:'Read paper', path:'/blob/main/paper/optimizing-classroom-space-allocation-mazo-quierra.pdf'
 },
 {
  name:'Ang Pasalubong Para Kay Belay', sample:'belay.jpg', movie:'belay.mp4', type:'Interactive storybook',
  summary:'Read along with a narrated Filipino storybook.',
  description:'A Filipino storybook about Belay and her grandfather. Readers can turn the pages themselves or follow along as the narration guides each page turn.',
  stack:'JavaScript · Vite · PageFlip · HTML · CSS · Vercel Analytics',
  preview:'<video class="portrait" aria-label="Belay imagines her grandfather guiding hikers" controls muted playsinline loop preload="metadata" src="assets/belay.mp4#t=0.1"></video>',
  repo:'flipbooknibelay', action:'Read the book', url:'https://flipbooknibelay.vercel.app/'
 },
 {
  name:'Tupadahan', type:'2D fighting game', sample:'tupadahan.png', movie:'tupadahan.mp4',
  summary:'A pixel art rooster fighting game for Android.',
  description:'Pick a rooster and its gear, then step into the arena. Time your jumps and special attacks while keeping an eye on your stamina. The game has four arcade levels and a LAN multiplayer mode.',
  stack:'Godot 4.5 · GDScript · Android',
  preview:'<video controls muted playsinline loop aria-label="Tupadahan gameplay with Red and Talisayin" preload="metadata" poster="assets/tupadahan.png" src="assets/tupadahan.mp4"></video><figcaption>Level 2 · Red vs. Talisayin</figcaption>',
  screens:[
   ['tupadahan-menu.png','Tupadahan','Main menu','The pixel art arena on the title screen.'],
   ['tupadahan-modes.png','Tupadahan','Mode select','Choose an arcade level, adjust the difficulty or start a LAN match.'],
   ['tupadahan-selection.png','Tupadahan','Character selection','Compare health, speed and strength before choosing a fighter.'],
   ['tupadahan.png','Tupadahan','Level 2','Red faces Talisayin with touch controls for jumping, attacking and special moves.']
  ]
 }
]
const projectNumber=i=>String(i+1).padStart(2,'0')
const cornerArrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const featured=projects.filter(p=>p.id)
const featureStrip=document.getElementById('work-tabs')
const previews=[]
const rows=[]
let selection=0
function selectSample(index){
 selection=index
 rows.forEach((row,i)=>{
  row.setAttribute('aria-pressed',i===index)
  previews[i].inert=i!==index
 })
 syncPreviews()
}

projects.forEach((project,i)=>{
 const number=projectNumber(i)
 if(project.id){
  const item=document.createElement('section')
  item.className='feature'
  item.id=project.id
  item.tabIndex=-1
  item.inert=true
  item.setAttribute('aria-labelledby',project.id+'-title')
  item.innerHTML=`<div class="feature-copy">
   <div class="kicker">${number} <span>/</span> ${project.type}</div>
   <h2 id="${project.id}-title">${project.id==='island'?'Island <i>Mysteries</i>':project.name}</h2>
   <p>${project.summary}</p>
   <small>${project.tools}</small>
   <button class="primary" aria-haspopup="dialog">${project.id==='island'?'Watch flyover':'View project'} ${cornerArrow}</button>
   ${project.id==='island'?`<button class="menu-link" aria-haspopup="dialog" aria-label="View main menu screenshot">Main menu ${cornerArrow}</button>`:''}
  </div>
  <button class="showcase" aria-label="Preview ${project.name}" aria-haspopup="dialog">${project.visual}</button>`
  item.querySelectorAll('.primary,.showcase').forEach(btn=>btn.onclick=()=>openProject(project,i))
  const menuLink=item.querySelector('.menu-link')
  if(menuLink)menuLink.onclick=()=>openGallery(project,0)
  document.getElementById('features').append(item)
  featureStrip.insertAdjacentHTML('beforeend',`<a href="#${project.id}" aria-label="${project.name}"><span>${number}</span><b>${project.name}</b></a>`)
 }else{
  const index=rows.length
  const row=document.createElement('button')
  const sample=document.createElement('button')
  row.innerHTML=`<span>${number}</span><strong>${project.name}</strong>${cornerArrow}`
  row.setAttribute('aria-controls','sample-'+i)
  row.setAttribute('aria-pressed',index===0)
  row.onpointerenter=e=>{if(e.pointerType==='mouse')selectSample(index)}
  row.onfocus=()=>selectSample(index)
  // On touch the list selects the preview, which is a separate, labelled link.
  let touch=false
  row.onpointerdown=e=>{touch=e.pointerType!=='mouse'&&selection!==index}
  row.onclick=e=>{
   selectSample(index)
   if(!touch||!e.detail)openProject(project,i)
   touch=false
  }
  sample.id='sample-'+i
  sample.className='sample'
  sample.inert=index!==0
  sample.setAttribute('aria-haspopup','dialog')
  sample.setAttribute('aria-label','Open '+project.name)
  const image=project.movie?
   `<video playsinline muted loop preload="none" poster="assets/${project.sample}" data-src="${project.movie}"></video>`:
   `<img alt="" src="assets/${project.sample}">`
  sample.innerHTML=`<span class="sample-screen">${image}</span><span class="sample-action">${project.type} <span>View project ${cornerArrow}</span></span>`
  sample.onclick=()=>openProject(project,i)
  rows.push(row)
  previews.push(sample)
  document.getElementById('entries').append(row)
  document.getElementById('samples').append(sample)
 }
})
featureStrip.insertAdjacentHTML('beforeend',`<a href="#more">More work ${cornerArrow}</a>`)
const clips=Array.from(document.querySelectorAll('[data-src]'))
const flyover=document.querySelector('#island video')
// Tie the title hold to playback so a paused or blocked preview keeps the menu.
flyover.addEventListener('timeupdate',()=>flyover.classList.toggle('flying',flyover.currentTime>=4))
function syncPreviews(){
 for(const clip of clips){
  // The outgoing preview can still be visible after focus changes.
  const feature=clip.closest('.feature')
  const offscreen=feature?feature.style.visibility!=='visible':clip.closest('[inert]')
  if(offscreen||stopped||document.hidden||dialog.open||gallery.open||navigator.connection?.saveData){
   clip.pause()
   if(offscreen&&clip===flyover&&clip.currentTime>0)clip.currentTime=0
   continue
  }
  // Keep the poster during entry. Starting a decoder mid-slide can stall it.
  if(feature&&destination!==null&&clip.paused)continue
  if(!clip.src)clip.src='assets/'+clip.dataset.src
  if(clip.paused)clip.play().catch(()=>{})
 }
}

function showDemos(project){
 const figure=$('content').querySelector('figure')
 figure.className='demos'
 figure.innerHTML='<video controls playsinline muted preload="metadata"></video><div role="group" aria-label="App recordings"></div><figcaption>Recorded in guest mode</figcaption>'
 const player=figure.querySelector('video')
 const controls=figure.querySelector('[role=group]')
 function select(demo,play){
  player.setAttribute('aria-label',project.name+' · '+demo.name)
  player.poster='assets/'+demo.poster
  player.src='assets/'+demo.file
  for(const button of controls.children)button.setAttribute('aria-pressed',button.textContent===demo.name)
  if(play)player.play().catch(()=>{})
 }
 for(const demo of project.demos){
  const button=document.createElement('button')
  button.textContent=demo.name
  button.onclick=()=>select(demo,true)
  controls.append(button)
 }
 select(project.demos[0],false)
}

function openProject(project,i){
 cancelTrip()
 const repo=project.repo?'https://github.com/ochna001/'+project.repo:null
 dialog.classList.add('project')
 $('dialog-label').textContent=projectNumber(i)+' / '+project.type
 $('heading').textContent=project.name
 dialog.classList.toggle('report',!!project.gallery)
 const images=project.gallery?shots:project.screens
 const screenButton=images?`<button data-shot="0">${project.gallery?project.action:images.length===1?'View screenshot':'Browse screenshots'}</button>`:''
 const action=!project.gallery&&project.action?`<a href="${project.url||repo+project.path}">${project.action} ${cornerArrow}</a>`:''
 const stills=project.screens?.map(([file,role,title],n)=>`<button aria-label="Enlarge ${title}" data-shot="${n}"><img src="assets/${file}" alt="${title}"></button>`).join('')
 const screenGrid=`<div class="screens ${project.id}">${stills}</div>${project.id==='invenova'?'<figcaption>Demo store data</figcaption>':''}`
 $('content').innerHTML=`<figure>${project.demos?'':project.gallery?reportPreview():project.preview||screenGrid}</figure>
  <div class="detail">
   <p>${project.description}</p><p class="stack">${project.stack}</p>
   <div class="links">${screenButton}${action}
   ${repo?`<a href="${repo}">GitHub ${cornerArrow}</a>`:''}</div>
  </div>`
 if(project.demos)showDemos(project)
 $('content').querySelectorAll('[data-shot]').forEach(btn=>btn.onclick=()=>openGallery(project,Number(btn.dataset.shot)))
 $('content').querySelectorAll('a').forEach(external)
 showInfo()
 if(project.id==='island')dialog.querySelector('video').play().catch(()=>{})
}

document.getElementById('info').addEventListener('close',()=>{
 syncPreviews()
 if(!dialog.classList.contains('project'))return
 dialog.classList.remove('project','report')
 $('dialog-label').innerHTML='ochna <span>/</span> 2026'
 $('content').replaceChildren()
})

const shots=[
 ['citizen-agent-k-chat','Resident','Report intake','Agent K asks for incident details before the resident confirms the report.','React Native · Expo · TypeScript'],
 ['citizen-report-receipt','Resident','Report receipt','Residents can track a report by reference number and add evidence or corrections.','React Native · Supabase · Firebase'],
 ['ireport','Admin','Dispatch console','A desk officer checks the location and assigns a response team.','Electron · React · TypeScript · SQLite · Leaflet'],
 ['admin-agent-k-advisory','Admin','Agent K advisory','The dispatcher reviews the advisory and decides which agency and team to send.','Electron · Python · FastAPI'],
 ['responder-dashboard','Responder','Field assignments','Responders check assigned incidents and their locations.','Android · Java · Kotlin · Firebase Cloud Messaging'],
 ['responder-bfp-form','Responder','Field report','Fire crews document their response on the BFP form.','Android · Java · Kotlin · Supabase'],
 ['agent-k-architecture','Agent K','Review pipeline','The backend checks the reported details against visual and contextual evidence. A dispatcher makes the final decision.','Python · FastAPI · Pydantic · Gemini · SigLIP 2']
]

function reportPreview(){
 return '<div class="report-grid">'+[0,2,4,6].map(i=>{
  const [image,role]=shots[i]
  return `<button data-shot="${i}" aria-haspopup="dialog"><img src="assets/${image}.png" alt=""><span>${role} ${cornerArrow}</span></button>`
 }).join('')+'</div><figcaption>Simulation data · Select an app or the Agent K diagram</figcaption>'
}

const gallery=document.getElementById('gallery')
let activeShot=0, galleryShots=shots, galleryName="iReport"
function openGallery(project,index){
 cancelTrip()
 $('content').querySelector('video')?.pause()
 galleryShots=project.gallery?shots:project.screens
 galleryName=project.name
 showShot(index)
 syncPreviews()
}
gallery.addEventListener('close',()=>{
 syncPreviews()
 if(!dialog.open)coast()
})
function showShot(index){
 activeShot=(index+galleryShots.length)%galleryShots.length
 const [name,role,title,description,stack]=galleryShots[activeShot]
 $('shot-count').textContent=`${galleryName} · ${activeShot+1} / ${galleryShots.length}`
 $('shot-title').textContent=role+' · '+title
 $('shot-detail').textContent=description
 const tech=document.createElement('small')
 tech.textContent=stack
 if(stack)$('shot-detail').append(tech)
 $('shot').alt=role+' — '+title
 $('shot').src='assets/'+name+(name.includes('.')?'':'.png')
 $('zoom-shot').setAttribute('aria-pressed','false')
 $('zoom-shot').setAttribute('aria-label','Zoom image')
 if(!gallery.open)gallery.showModal()
 gallery.querySelector('[aria-live]').scrollTop=0
 gallery.querySelector('.shot-view').scrollTo(0,0)
}
document.getElementById('previous-shot').onclick=()=>showShot(activeShot-1)
document.getElementById('next-shot').onclick=()=>showShot(activeShot+1)
document.getElementById('close-gallery').onclick=()=>gallery.close()
document.getElementById('zoom-shot').onclick=function(e){
 const view=this.parentElement
 const bounds=view.getBoundingClientRect()
 const image=$('shot')
 const ratio=Math.min(bounds.width/image.naturalWidth,bounds.height/image.naturalHeight)
 const x=e.detail ? .5+(e.clientX-bounds.left-bounds.width/2)/(image.naturalWidth*ratio) : .5
 const y=e.detail ? .5+(e.clientY-bounds.top-bounds.height/2)/(image.naturalHeight*ratio) : .5
 const zoom=this.getAttribute('aria-pressed')!=='true'
 this.setAttribute('aria-pressed',String(zoom))
 this.setAttribute('aria-label',zoom?'Fit image':'Zoom image')
 if(zoom)view.scrollTo(x*view.scrollWidth-view.clientWidth/2,y*view.scrollHeight-view.clientHeight/2)
}
gallery.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  showShot(activeShot+(e.key==='ArrowRight'?1:-1))
 }
}
