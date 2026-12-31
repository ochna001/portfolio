const $ = id => document.getElementById(id)
const phone = matchMedia('(max-aspect-ratio:9/10), (max-width:660px) and (orientation:portrait)')
const reduced = matchMedia('(prefers-reduced-motion:reduce)')
const film = $('film')
const scrollLimit = () => Math.max(1,document.documentElement.scrollHeight-innerHeight)
const clamp = x => Math.min(1,Math.max(0,x))
const scenes = ['home',...featured.map(p=>p.id),'more','about','contact']
const nextLabels = ['Explore work',...featured.map((_,i)=>i===featured.length-1?'More work':'Next project'),'About me','Scroll to contact','Back to top']
const lastIndex = scenes.length-1
document.body.style.setProperty('--stops',lastIndex)
let sceneHeight = scrollLimit()/lastIndex
const scrollPosition = () => lastIndex*clamp(scrollY/(sceneHeight*lastIndex))
const mix = (a,b,t) => a+(b-a)*t
function ease(x,a,b){
 const t=clamp((x-a)/(b-a))
 return t*t*(3-2*t)
}
const grain = document.querySelector('.grain')
const ink = document.querySelector('header')
const rail = document.querySelector('.rail')
const hint = $('dive').querySelector('span')
let stopped = reduced.matches
let progress = 0, easedScroll = 0, lastScene
let width, height, viewport, playable = false
const media = ['mist','pearl','ribbon','rose'].map(id=>{
 const node=$(id)
 return {id,node,photo:node.querySelector('.live'),paint:node.querySelector('.pigment')}
})

// The same photographs move between compositions. Position each
// by the centre of its bell, independently of the length of its tentacles.
// Numbers are starting and ending x/y fractions, width in vh, bell x/y, and tint strength.
const desktop = {
 mist:   [.30,.88,47, .483,.5,36, .59,.205,.43],
 pearl:  [.831,.365,60, .653,.46,46, .50,.48,.46],
 ribbon: [.559,.25,45, .816,.477,31, .50,.46,.44],
 rose:   [.99,.79,38, .925,.615,26, .547,.307,.45]
}
const mobile = {
 mist:   [.05,1.02,27, .155,.648,23, .59,.205,.44],
 pearl:  [.735,.28,34, .45,.62,28, .50,.48,.46],
 ribbon: [.23,.35,28, .739,.634,20, .50,.46,.43],
 rose:   [.92,.93,21, .928,.70,15, .547,.307,.45]
}
const features=featured.map(p=>$(p.id))
const moreIndex=scenes.indexOf('more')
const projectViews=features.map(page=>{
 const copy=page.querySelector('.feature-copy')
 const preview=page.querySelector('.showcase')
 return {page,copy,lines:[...copy.children],preview}
})
let stackedProjects
const profilePhoto=$('about-photo')
const bioDetails=$('bio').querySelectorAll('p,.actions')
let moonStart

// The hero and first project are ready immediately. Fetch full-resolution
// artwork as visitors approach each scene, including reverse and direct jumps.
const deferred=scenes.map(id=>Array.from($(id).querySelectorAll('[data-image],[data-poster]')))
deferred[lastIndex].push(...$('drift').querySelectorAll('[data-image]'))
function prepareScene(index){
 const items=deferred[index]
 if(!items?.length)return
 for(const item of items){
  if(item.dataset.poster){
   item.poster=item.dataset.poster
  }else{
   item.fetchPriority='high'
   item.decoding='async'
   // The two outer phones are at most 28% of the showcase. The gallery
   // always uses the original dimensions regardless of preview density.
   if(item.dataset.small){
    item.sizes='(max-aspect-ratio:10/9) 28vw, 16vw'
    item.srcset=`${item.dataset.small} 540w, ${item.dataset.image} 1080w`
   }
   item.src=item.dataset.image
   item.decode?.().catch(()=>{})
  }
 }
 items.length=0
}
function prepareTrip(end){
 prepareScene(end)
 if(end>0&&end>progress&&!navigator.connection?.saveData){
  prepareScene(end+1)
  prepareScene(end+2)
 }
}
let narrow=phone.matches
function layout(){
 narrow=phone.matches
 sceneHeight=scrollLimit()/lastIndex
 if(!narrow&&!film.hasAttribute('poster'))film.poster='assets/hero-loop-poster.jpg?v=3'
 width=$('ocean').clientWidth
 height=$('ocean').clientHeight
 viewport = narrow ? mobile : desktop
 const unit = (narrow ? Math.min(height,width*2.14) : Math.min(height*1.1,width*.66))/100
 for(const fish of media){
  const d=viewport[fish.id]
  fish.start=d[2]*Math.min(height/100,unit)
  fish.end=d[5]*unit
  fish.node.style.width=fish.start+'px'
  fish.node.style.transformOrigin=d[6]*100+'% '+d[7]*100+'%'
 }
 // Anchor the moon to the preview itself, excluding its caption. Read layout
 // only on resize so scrolling never resizes or recrops the photograph.
 const preview=$('samples'), screen=preview.querySelector('.sample-screen')
 const frame=$('portrait-frame')
 moonStart={
  x:preview.offsetParent.offsetLeft+preview.offsetLeft+preview.offsetWidth/2-frame.offsetLeft-frame.offsetWidth*.36,
  y:preview.offsetParent.offsetTop+preview.offsetTop+screen.offsetTop+screen.offsetHeight/2-frame.offsetTop-frame.offsetHeight/2,
  scale:clamp(Math.min(preview.offsetWidth/frame.offsetWidth,screen.offsetHeight/frame.offsetHeight)*1.12)
 }
 // Fade moving project content before it reaches either navigation bar.
 const top=ink.offsetTop+ink.offsetHeight, bottom=featureStrip.offsetTop
 $('features').style.maskImage=`linear-gradient(transparent ${top}px, black ${top+12}px, black ${bottom-12}px, transparent ${bottom}px)`
 const {copy,preview:showcase}=projectViews[0]
 stackedProjects=showcase.offsetTop+showcase.offsetHeight<=copy.offsetTop
 setupDust()
 draw(progress,true)
}

// Both scroll directions use the same positions, including mid-gesture reversals.
function drawProfile(reveal,t){
 const emerge=ease(reveal,.08,narrow ? .79:.91)
 const lift=ease(t,0,.76)
 const bio=ease(reveal,narrow ? .44:.29,narrow ? .76:.65)
 const leave=ease(t,.065,.47)
 $('bio').style.opacity=bio*(1-leave)
 $('bio').style.translate=`0 ${(1-bio)*6.5-leave*7}vh`
 bioDetails.forEach((row,i)=>{
  const ready=ease(reveal,(narrow ? .57:.41)+i*.055,.82+i*.065)
  row.style.opacity=ready
  row.style.translate=`0 ${(1-ready)*14}px`
 })
 $('glow').style.opacity=ease(reveal,.06,.91)*(1-ease(t,.32,.81))
 const visible=ease(reveal,.10,.54)*(1-ease(t,.09,.63))
 profilePhoto.style.opacity=visible
 const accent=$('about-accent')
 if(accent)accent.style.opacity=visible*(narrow?.12:.2)
 if(!visible)return
 const arc=Math.sin(Math.PI*emerge)
 const dx=moonStart.x*(1-emerge)+width*(.045*arc+.07*lift)
 const dy=moonStart.y*(1-emerge)-height*(.055*arc+(narrow ? .34:.55)*lift)
 const scale=mix(moonStart.scale,1,emerge)+.12*lift
 profilePhoto.style.transform=`translate3d(${dx}px,${dy}px,0) scale(${scale}) rotate(${-6*(1-emerge)+8*lift}deg)`
}

// Each bell follows its own arc toward the surface. The pale jellyfish
// below the project preview stays in the water all the way to Contact.
// Entries: start x/y, relative size, sideways drift, first/last movement.
const ascent={
 pearl:  [.91,.83,.88,-.032,0,1],
 ribbon: [1.04,.76,.81, .016,.06,.95],
 mist:   [.37,.97,.86, .026,.02,.93],
 rose:   [1.01,.93,.78,-.016,.16,1]
}
const phoneAscent={
 pearl:  [.93,.87,.85,-.038,0,1],
 ribbon: [1.01,.80,.83, .047,.07,.94],
 mist:   [.02,.90,.92, .024,.03,.95],
 rose:   [1.04,.98,.85,-.014,.14,1]
}
function drawShoal(current,drift,reveal,t){
 for(const {node,id,photo,paint,start,end} of media){
  const [x0,y0,,x1,y1,,ax,ay,alpha]=viewport[id]
  const pearl=id==='pearl', ribbon=id==='ribbon'
  const [sx,sy,size,driftX,begin,finish]=(narrow?phoneAscent:ascent)[id]
  const path=ease(t,begin,finish)
  const bend=Math.sin(Math.PI*path)
  let x=mix(width*x0,width*(pearl ? .92-.14*drift:.12+.10*drift),current)
  let y=mix(height*y0,height*(pearl ? .21+.53*drift:.86-.67*drift),current)
  let w=mix(start,start*(pearl?1.1:1.45),current)
  let live=pearl||ribbon?current*(pearl ? .32:.27):0
  if(reveal>0){
   if(ribbon&&!t){
    const lift=ease(reveal,0,.82)
    x=width*(.22-.12*lift)
    y=height*(.19-.36*lift)
    w=start*(1.45-.33*lift)
    live=.27*(1-ease(reveal,0,.61))
   }else{
    const settle=ease(reveal,0,1)
    const grow=mix(1.1,size,settle)
    x=width*(mix(mix(.78,sx,settle),x1,path)+driftX*bend)
    y=height*(mix(mix(.74,sy,settle),y1,path)-.041*bend)
    w=mix(start*grow,end,path)
    const shade=pearl?mix(.32,.085,settle):0
    const strength=pearl ? .75:ribbon ? .49:.4
    live=mix(shade,strength,ease(t,begin,.42))*(1-ease(t,.36,.70))
   }
  }
  const pigment=alpha*ease(t,.21+begin,.67+begin*.8)
  const hidden=(!live&&!pigment)||t>=.78
  if(hidden&&node.classList.contains('resting'))continue
  node.classList.toggle('resting',hidden)
  node.style.transform=`translate3d(${x}px,${y}px,0) translate(${-ax*100}%,${-ay*100}%) scale(${w/start}) rotate(${driftX*170*bend}deg)`
  node.style.opacity=1-ease(t,.34,.78)
  if(photo)photo.style.opacity=live
  paint.style.opacity=pigment
 }
}

// Drive each layer from scene position so a mid-transition reversal retraces
// the same path. Keep the original entrances from Home and More work.
function drawProjects(position){
 // Paint the first preview behind the opaque home panels at its entry
 // scale. It stays inert, and normal visibility takes over as soon as we move.
 const stage=position===0&&!stopped&&!narrow
 $('features').style.zIndex=stage?'-1':''
 const paired=position>=1&&position<=features.length
 const fadeStart=stackedProjects ? .27 : .13
 const fadeEnd=stackedProjects ? .50 : .37
 let mediaChanged=false
 projectViews.forEach((view,i)=>{
  const {page,copy,lines,preview}=view
  const preparing=stage&&i===0
  const d=preparing?-.60:position-(i+1), distance=Math.abs(d)
  const opacity=paired||preparing?1:1-ease(distance,.10,.61)
  const mediaFade=stackedProjects?ease(distance,.48,.81):ease(distance,.40,.70)
  const visible=paired?mediaFade<1:opacity>0
  if(view.visible!==visible){
   view.visible=visible
   page.style.visibility=visible?'visible':'hidden'
   if(preview.querySelector('video'))mediaChanged=true
  }
  if(!visible)return
  page.style.opacity=opacity
  page.style.translate=paired?'none':`0 ${-d*47}vh`
  copy.style.opacity=paired?1:1-ease(distance,.18,.48)
  copy.style.translate=paired?'none':`0 ${-d*8}vh`

  // The project name leads, followed by the summary, tools and actions.
  lines.forEach((line,n)=>{
   const stagger=Math.min(n,4)*.032
   const offset=stackedProjects?Math.sign(d)*(.064-stagger):stagger
   const fade=paired?ease(distance+offset,fadeStart,fadeEnd):0
   line.style.opacity=1-fade
   line.style.translate=fade?`0 ${-Math.sign(d)*fade*(stackedProjects?1.7:3.8)}vh`:'none'
   line.style.pointerEvents=fade>.8?'none':''
  })

  preview.style.opacity=paired?1-mediaFade:1
  if(!paired){
   preview.style.translate='none'
   preview.style.scale=1-.1*distance
  }else if(stackedProjects){
   // On narrow screens both previews share a row. Slide them past each
   // other in project order, leaving the text area clear.
   const slide=ease(distance,.05,.95)
   preview.style.translate=`${-Math.sign(d)*slide*51}vw 0`
   preview.style.scale=1-.49*ease(distance,.05,.59)
  }else{
   // Alternating columns leave room for both previews at the midpoint.
   const drift=ease(distance,0,.70)
   preview.style.translate=`${(i%2?-1:1)*drift*4}vw ${-Math.sign(d)*drift*7}vh`
   preview.style.scale=1-.22*drift
  }
 })
 if(mediaChanged)syncPreviews()
}

// Only update layers whose portion of the scroll timeline has changed.
// A layout or motion change invalidates every layer, even at the same position.
let lastDraw=null
function draw(position,force=false){
 if(stopped)position=Math.round(position)
 const enter=clamp(position), reveal=clamp(position-moreIndex), t=clamp(position-moreIndex-1)
 const drift=clamp((position-1)/(moreIndex-1))
 const intro=force||enter!==lastDraw?.enter
 const profile=force||reveal!==lastDraw?.reveal
 const footer=force||t!==lastDraw?.t
 const moving=force||drift!==lastDraw?.drift
 const calm=stopped?0:1
 const rush=ease(enter,0,.94)
 if(intro||moving){
  drawProjects(position)
  featureStrip.style.opacity=ease(enter,.48,.92)*(1-ease(position,moreIndex-.96,moreIndex-.42))
 }
 if(moving||profile){
  const more=$('more'), offset=position-moreIndex, exit=ease(reveal,0,.44)
  const alpha=offset>0?1-ease(offset,.035,.395):1-ease(-offset,.10,.61)
  more.style.opacity=alpha
  more.style.visibility=alpha?'visible':'hidden'
  if(alpha){
   more.style.translate=`0 ${Math.max(0,-offset)*12}vh`
   more.firstElementChild.style.translate=`0 ${-exit*(narrow?7:height*.045)}px`
   more.lastElementChild.style.transform=`translateY(${-exit*2}vh) scale(${1-exit*.11})`
  }
 }
 if(profile||footer){
  drawProfile(reveal,t)
  $('about').classList.toggle('resting',reveal<=.08||t>=.65)
  const changing=Math.min(Math.abs(reveal-.5),Math.abs(t-.5))
  hint.style.opacity=ease(changing,0,.135)
  $('byline').style.opacity=.85*ease(changing,0,.135)
 }
 const current=ease(position,.09,.85)*(1-ease(reveal,.12,.94))
 if(intro||profile)$('current').style.opacity=current
 if(moving)$('current').style.translate=`0 ${-10*drift}%`
 if(intro){
  $('home').style.opacity=1-ease(enter,.02,.39)
  $('home').style.translate=`0 ${-17*rush*calm}vh`
  const panels=$('panels')
  const panelFade=1-ease(enter,.04,.62)
  panels.style.opacity=panelFade
  panels.style.visibility=panelFade?'visible':'hidden'
  panels.style.pointerEvents=panelFade>.35?'auto':'none'
  panels.classList.toggle('resting',!panelFade)
 }
 if(intro||footer){
  // Keep the desktop water composited beneath Home for the first scroll.
  const waterStart=stopped||narrow?0:.02
  const waterMotion=Math.max(waterStart,rush)*calm
  $('water').style.opacity=Math.max(waterStart,ease(enter,.12,.78))*(1-ease(t,.04,.62))
  $('water').style.transform=`translateY(${-4*waterMotion}%) scale(${1+.06*waterMotion})`
 }
 if(footer){
  $('contact').style.opacity=ease(t,.46,.83)
  $('contact').style.translate=`0 ${9*(1-ease(t,.34,.95))*calm}vh`
  $('light').style.opacity=ease(t,.035,.55)
  $('light').style.transform=`translateY(${(1-ease(t,.01,.93))*51}%)`
  $('paper').style.opacity=ease(t,.26,.89)
  $('drift').style.opacity=ease(t,.30,.82)
  $('drift').classList.toggle('resting',t<=.28)
  $('dust').style.opacity=(1-ease(t,.19,.75))*.84
  grain.style.mixBlendMode=t<.56?'soft-light':'multiply'
  grain.style.opacity=t<.56 ? .35*(1-ease(t,.3,.56)):.12*ease(t,.56,.9)
  ink.style.color=`color-mix(in srgb, var(--ink) ${100*ease(t,.52,.61)}%, var(--cream))`
  rail.style.color=`color-mix(in srgb, var(--ink) ${100*ease(t,.37,.45)}%, var(--cream))`
  $('dive').querySelector('svg').style.transform=`rotate(${90-180*ease(t,.4,.63)}deg)`
 }
 drawShoal(current,drift,reveal,t)
 lastDraw={enter,drift,reveal,t}
 const scene=Math.round(position)
 if(scene!==lastScene){
  lastScene=scene
  prepareScene(scene)
  prepareScene(scene+1)
  prepareScene(scene-1)
  document.body.classList.toggle('landing',scene===0)
  document.body.classList.toggle('surface',scene===lastIndex)
  const working=scene>0&&scene<=moreIndex
  document.body.classList.toggle('working',working)
  scenes.forEach((id,i)=>$(id).inert=i!==scene)
  featureStrip.inert=!working||scene===moreIndex
  document.querySelectorAll('nav a').forEach(link=>{
   const target=working&&!featureStrip.contains(link)?'work':scenes[scene]
   if(link.hash==='#'+target)link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
  })
  syncPreviews()
  $('dive').href='#'+scenes[(scene+1)%scenes.length]
  hint.textContent=nextLabels[scene]
  updateCredit()
 }
 if(!dustFrame&&!stopped&&position>0&&t<=.77)dustFrame=requestAnimationFrame(particles)
 syncFilm()
}

// Only attach the movie when it can play. Small screens use the portrait pair.
function syncFilm(){
 const allowed=!narrow&&!stopped&&!navigator.connection?.saveData
 const active=allowed&&!document.hidden&&progress>.28&&progress<moreIndex+1.35
 if(active===playable)return
 playable=active
 if(!active){film.pause();return}
 if(!film.hasChildNodes()){
  for(const ext of ['webm','mp4']){
   const source=document.createElement('source')
   source.src='assets/hero-loop.'+ext+'?v=3'
   source.type='video/'+ext
   film.append(source)
  }
  normalFilm()
 }
 film.muted=true
 normalFilm()
 film.play().then(normalFilm).catch(()=>{})
}
function normalFilm(){
 film.defaultPlaybackRate=1
 film.playbackRate=1
}
film.addEventListener('play',normalFilm)
film.addEventListener('playing',normalFilm)
film.addEventListener('loadedmetadata',normalFilm)
film.addEventListener('ratechange',()=>{if(film.playbackRate!==1)normalFilm()})
// Group wheel events by gesture, independently of the animation duration.
const wheelQuietMs=110
let lastWheel=-Infinity, wheelDirection=0, destination=null
function stepScene(direction){
 if(overlayOpen())return
 let end=lastScene+direction
 if(destination!==null){
  const ahead=(destination-progress)*direction
  // Allow one additional step in flight, without building a long backlog.
  if(ahead>1)return
  if(ahead>0)end=destination+direction
  else end=direction>0?Math.ceil(progress):Math.floor(progress)
 }
 if(end>=0&&end<=lastIndex)travel(end,true)
}
addEventListener('wheel',e=>{
 if(e.defaultPrevented||overlayOpen()||e.ctrlKey||e.metaKey||!e.deltaY||window.visualViewport?.scale>1)return
 e.preventDefault()
 if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
 const direction=Math.sign(e.deltaY)
 const fresh=direction!==wheelDirection||e.timeStamp-lastWheel>wheelQuietMs
 lastWheel=performance.now()
 wheelDirection=direction
 if(fresh)stepScene(direction)
},{passive:false})

// Wait for a short vertical drag to distinguish a swipe from a tap.
// Listen on the scene layer only so dialog content keeps native scrolling.
const ocean=$('ocean')
let swipe=null
ocean.addEventListener('touchstart',e=>{
 const point=e.touches[0]
 swipe=e.touches.length===1&&!(window.visualViewport?.scale>1)
  ? {x:point.clientX,y:point.clientY,used:false} : null
},{passive:true})
function checkSwipe(point){
 const dx=point.clientX-swipe.x, dy=swipe.y-point.clientY
 if(swipe.used||Math.abs(dy)<10||Math.abs(dx)>Math.abs(dy))return
 swipe.used=true
 stepScene(Math.sign(dy))
}
ocean.addEventListener('touchmove',e=>{
 if(!swipe||e.touches.length!==1||!e.cancelable)return
 e.preventDefault()
 checkSwipe(e.touches[0])
},{passive:false})
ocean.addEventListener('touchend',e=>{
 // Short swipes can end before the browser sends a touchmove.
 if(swipe&&!e.touches.length&&e.cancelable&&!e.defaultPrevented){
  checkSwipe(e.changedTouches[0])
  if(swipe.used)e.preventDefault()
 }
 swipe=null
},{passive:false})
ocean.addEventListener('touchcancel',()=>{swipe=null},{passive:true})

// A small reusable set of sprites per view. Only transform and opacity animate.
const bubbleLayers=document.querySelectorAll('.bubbles')
function clearBubbles(){
 for(const layer of bubbleLayers){
  for(const animation of layer.getAnimations({subtree:true}))animation.cancel()
 }
}
for(const layer of bubbleLayers){
 const scene=layer.parentElement
 const pool=[]
 let next=0,origin=null
 function release(x,y,size,hover=false){
  const slot=pool[next] ??= {node:layer.appendChild(document.createElement('span'))}
  next=(next+1)%18
  slot.animation?.cancel()
  const drift=(Math.random()-.5)*(hover?24:58)
  const sway=(Math.random()-.5)*(hover?10:24)
  const rise=(hover?26:48)+size*2+Math.random()*(hover?16:40)
  const frame=(offset,scale,opacity,bend)=>({
   offset,opacity:opacity*(hover ? .62 : 1),
   transform:`translate3d(${x+drift*offset+sway*bend}px,${y-rise*offset}px,0) rotate(-32deg) scale(${scale*size/22})`
  })
  slot.animation=slot.node.animate([
   frame(0,.45,.32,0),frame(.14,.96,.9,.55),frame(.4,1,.8,1),
   frame(.72,1.06,.54,-.55),frame(1,1.13,0,0)
  ],(hover?540:750)+Math.random()*220)
 }
 function start(point){
  origin=null
  if(!point||stopped||window.visualViewport?.scale>1||point.target.closest('#motion'))return
  const {clientX:x,clientY:y}=point
  origin={x,y,time:-Infinity,hover:false}
  let angle=Math.random()*Math.PI*2
  for(const size of [21,10,14,7]){
   const radius=16+Math.random()*10
   release(x+Math.cos(angle)*radius,y+Math.sin(angle)*radius,size)
   angle+=Math.PI/2
  }
 }
 // Ignore tiny movements and sample the latest position without replaying skipped points.
 function trail({clientX:x,clientY:y},time,hover=false){
  if(stopped)return
  if(!origin||origin.hover!==hover){
   origin=hover?{x,y,time:-Infinity,hover}:null
   return
  }
  if(time-origin.time<(hover?115:56))return
  const dx=x-origin.x,dy=y-origin.y
  if(dx*dx+dy*dy<(hover?36*36:18*18))return
  origin={x,y,time,hover}
  release(x+(Math.random()-.5)*14,y+(Math.random()-.5)*12,
   hover?8+Math.random()*5:7+Math.random()**2*12,hover)
 }
 scene.addEventListener('touchstart',e=>start(e.touches.length===1?e.touches[0]:null),{passive:true})
 scene.addEventListener('touchmove',e=>{
  if(e.touches.length===1)trail(e.touches[0],e.timeStamp)
 },{passive:true})
 scene.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'&&e.button===0)start(e)
 },{passive:true})
 scene.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return
  if(e.buttons===1)trail(e,e.timeStamp)
  else if(e.pointerType==='mouse'&&!e.buttons)trail(e,e.timeStamp,true)
 },{passive:true})
 scene.addEventListener('pointerleave',e=>{
  if(e.pointerType!=='touch')origin=null
 },{passive:true})
}

// The scene animation drives both rendering and the browser scroll position.
// Ignore our own scroll events, including fractional pixel rounding.
function paintPosition(position){
 progress=position
 window.scrollTo(0,position*sceneHeight)
 draw(position)
}
function coast(){
 if(easedScroll||overlayOpen()||window.visualViewport?.scale>1)return
 const position=scrollPosition()
 if(Math.abs(position-progress)*sceneHeight>=1){
  stepScene(Math.sign(position-progress))
 }else if(progress!==lastScene){
  travel(lastScene)
 }
}
addEventListener('scroll',coast,{passive:true})
addEventListener('resize',()=>{
 layout()
 window.scrollTo(0,progress*sceneHeight)
})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)clearBubbles()
 syncFilm()
 syncPreviews()
})
let sceneVelocity=0 // scenes per millisecond
function cancelTrip(){
 cancelAnimationFrame(easedScroll)
 easedScroll=0
 destination=null
 sceneVelocity=0
}
// Count only forward steps that cross a scene boundary. Direct links, layout
// updates and reversing before arrival must not manufacture scroll depth.
const scrolledScenes=new Set()
function recordDepth(index){
 if(scrolledScenes.has(index))return
 scrolledScenes.add(index)
 const label=featured[index-1]?.name || $(scenes[index]).querySelector('.kicker,h2')?.textContent.trim() || scenes[index]
 const percent=Math.round(1000*index/lastIndex)/10
 trackPortfolioEvent(`scroll-${String(index).padStart(2,'0')}-${eventSlug(label)}`,`Scroll ${percent}% · ${label}`)
}
function travel(end,stepping=false){
 prepareTrip(end)
 const carry=sceneVelocity*Math.sign(end-progress)
 cancelTrip()
 const from=progress, start=performance.now()
 const distance=Math.abs(end-from)
 if(!distance){paintPosition(end);return}
 let nextBoundary=Math.floor(from)+1
 function advance(position){
  paintPosition(position)
  if(stepping){
   while(nextBoundary<=position)recordDepth(nextBoundary++)
  }
 }
 // A direct navigation jump should not play all the intervening projects.
 if(stopped||(!stepping&&distance>1.15)){
  const jump=()=>advance(end)
  if(!stopped&&document.startViewTransition)document.startViewTransition(jump)
  else jump()
  return
 }
 const surfacing=Math.min(from,end)>=moreIndex-.01
 destination=end
 const duration=(surfacing?1080:910)*Math.pow(distance,.7)
 // A second gesture in the same direction continues at the current speed.
 // Start fresh on reversal and bound the slope to prevent overshoot.
 const slope=carry>0?Math.min(2,carry*duration/distance):1
 function move(now){
  const t=clamp((now-start)/duration)
  const phase=t*t*(3-2*t)+slope*t*(1-t)**2
  sceneVelocity=(end-from)/duration*(1-t)*(6*t+slope*(1-3*t))
  advance(t===1?end:mix(from,end,phase))
  easedScroll=t<1?requestAnimationFrame(move):0
  if(t===1){
   destination=null
   syncPreviews()
  }
 }
 easedScroll=requestAnimationFrame(move)
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
 const anticipate=()=>prepareScene(scenes.indexOf(a.hash.slice(1)))
 a.addEventListener('pointerenter',anticipate)
 a.addEventListener('focus',anticipate)
 a.addEventListener('touchstart',anticipate,{passive:true})
 a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  const end=scenes.indexOf(a.hash.slice(1))
  if(featureStrip.contains(a)&&featured[end-1])trackProject(featured[end-1],'select')
  travel(end)
 })
})
document.querySelectorAll('a[href^="#"],.feature button,.sample,[data-project],#skills-link').forEach(a=>{
 // A tap just after a fling can lose its compatibility click on mobile.
 let press
 a.addEventListener('touchstart',e=>{
  press=e.touches.length===1 ? e.touches[0] : null
 },{passive:true})
 a.addEventListener('touchend',e=>{
  const up=e.changedTouches[0]
  if(!press||swipe?.used||!e.cancelable||Math.hypot(press.clientX-up.clientX,press.clientY-up.clientY)>9)return
  e.preventDefault()
  a.click()
 },{passive:false})
})
addEventListener('keydown',e=>{
 if(overlayOpen()||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('button,a')&&e.key===' ')return
 if(['Home','End','PageUp','PageDown','ArrowUp','ArrowDown',' '].includes(e.key)){
  e.preventDefault()
  if(e.repeat)return
  if(e.key==='Home'||e.key==='End')travel(e.key==='Home'?0:lastIndex)
  else stepScene(e.key==='PageUp'||e.key==='ArrowUp'||(e.key===' '&&e.shiftKey)?-1:1)
 }
})

const canvas=$('dust'), ctx=canvas.getContext('2d')
let motes=[],dustFrame=0,lastTick=0
function setupDust(){
 if(canvas.width===width&&canvas.height===height&&motes.length)return
 canvas.width=width
 canvas.height=height
 motes=Array.from({length:Math.min(94,width/14)},()=>({
  x:Math.random()*width,y:Math.random()*height,r:.35+Math.random()*1.15,s:.01+Math.random()*.015
 }))
}
function particles(time){
 if(stopped||progress===0||progress>lastIndex-.23){
  dustFrame=0
  ctx.clearRect(0,0,width,height)
  return
 }
 dustFrame=requestAnimationFrame(particles)
 if(time-lastTick<32)return
 const delta=Math.min(time-lastTick,50)
 lastTick=time
 ctx.clearRect(0,0,width,height)
 for(const m of motes){
  m.y-=delta*m.s*.35
  if(m.y<0)m.y=height
  ctx.beginPath()
  ctx.fillStyle='rgba(210,223,255,'+(.37+.24*Math.sin(time*.0009+m.x))+')'
  ctx.arc(m.x+Math.sin(time*.00032+m.y*.003)*10,m.y,m.r,0,Math.PI*2)
  ctx.fill()
 }
}
function setMotion(off){
 cancelTrip()
 stopped=off
 if(off)clearBubbles()
 syncFilm()
 syncPreviews()
 lastDraw=null
 paintPosition(lastScene)
 document.body.classList.toggle('still',off)
 const label=off?'Play motion':'Pause motion'
 $('motion').setAttribute('aria-label',label)
 $('motion').title=label
 $('motion').querySelector('use').setAttribute('href',off?'#play':'#pause')
}
$('motion').onclick=()=>setMotion(!stopped)
reduced.addEventListener('change',()=>setMotion(reduced.matches))

const dialog=$('info')
const skills=$('skills')
function overlayOpen(){
 return dialog.open||gallery.open||skills.open
}
const allCredits=fetch('assets/credits.json?v=7').then(res=>res.json())
function external(a){
 a.target='_blank'
 a.rel='noopener noreferrer'
}
async function updateCredit(){
 const sceneIndex=lastScene
 const data=await allCredits
 if(sceneIndex!==lastScene)return
 const scene=scenes[sceneIndex]
 if(sceneIndex===0){
  const files=['panel-drift.webp','panel-tide.webp','panel-glow.webp','panel-moon.webp']
  const nodes=['Photos by ']
  const seen=new Set()
  files.forEach(file=>{
   const entry=data[file]
   if(seen.has(entry.author))return
   seen.add(entry.author)
   if(nodes.length>1)nodes.push(', ')
   const link=document.createElement('a')
   link.href=entry.post_url
   link.textContent='@'+entry.author
   external(link)
   nodes.push(link)
  })
  $('byline').replaceChildren(...nodes)
  return
 }
 if(scene==='contact'){
  const files=['nettle-glow.webp','footer-jelly.webp']
  const nodes=['Photos by ']
  const seen=new Set()
  files.forEach(file=>{
   const entry=data[file]
   if(seen.has(entry.author))return
   seen.add(entry.author)
   if(nodes.length>1)nodes.push(', ')
   const link=document.createElement('a')
   link.href=entry.post_url
   link.textContent='@'+entry.author
   external(link)
   nodes.push(link)
  })
  const cluster=data['nettle-cluster.webp']
  if(cluster){
   nodes.push(', ')
   const link=document.createElement('a')
   link.href=cluster.profile_url||cluster.post_url
   link.textContent=cluster.display_name||('Photo:'+cluster.author)
   external(link)
   nodes.push(link)
  }
  $('byline').replaceChildren(...nodes)
  return
 }
 if(scene==='about'){
  const files=['aqua.webp','soda-group.webp']
  const nodes=['Photos by ']
  files.forEach((file,i)=>{
   const entry=data[file]
   if(i)nodes.push(', ')
   const link=document.createElement('a')
   link.href=entry.post_url
   link.textContent='@'+entry.author
   external(link)
   nodes.push(link)
  })
  $('byline').replaceChildren(...nodes)
  return
 }
 const movie=sceneIndex>0&&sceneIndex<=moreIndex&&!narrow
 const key=movie?'hero-loop.webm':'moon.webp'
 const entry=data[key]
 const link=document.createElement('a')
 link.href=entry.post_url
 link.textContent='@'+entry.author
 external(link)
 $('byline').replaceChildren(movie?'Film by ':'Photo by ',link)
}
function showInfo(){
 dialog.showModal()
 $('dialog-body').scrollTop=0
 syncPreviews()
}
function creditUses(entry){
 const uses=entry.used_in
 if(Array.isArray(uses))return uses.filter(Boolean)
 return uses?[uses]:[]
}
function groupCredits(data){
 const creators=[]
 const byAuthor=new Map()
 const works=new Map()
 Object.entries(data).forEach(([file,entry])=>{
  if(!entry?.author||!entry.post_url)return
  const uses=creditUses(entry)
  if(!uses.length)return
  const source=entry.source||entry.filename||file
  let creator=byAuthor.get(entry.author)
  if(!creator){
   creator={
    author:entry.author,
    display_name:entry.display_name||('@'+entry.author),
    profile_url:entry.profile_url||('https://x.com/'+entry.author),
    works:[]
   }
   byAuthor.set(entry.author,creator)
   creators.push(creator)
  }else{
   if(entry.display_name)creator.display_name=entry.display_name
   if(entry.profile_url)creator.profile_url=entry.profile_url
  }
  let work=works.get(source)
  if(!work){
   work={
    source,
    author:entry.author,
    post_url:entry.post_url,
    thumb:entry.thumb||(/\.(webp|jpg|jpeg|png|gif)$/i.test(file)?file:''),
    thumb_position:entry.thumb_position||'',
    used_in:[]
   }
   works.set(source,work)
   creator.works.push(work)
  }
  uses.forEach(label=>{
   if(!work.used_in.includes(label))work.used_in.push(label)
  })
  if(!work.thumb&&entry.thumb)work.thumb=entry.thumb
  if(!work.thumb_position&&entry.thumb_position)work.thumb_position=entry.thumb_position
 })
 return creators.filter(creator=>creator.works.length)
}
document.querySelector('[data-open="credits"]').onclick=async()=>{
 const data=await allCredits
 const list=document.createElement('div')
 list.className='credits'
 groupCredits(data).forEach(creator=>{
  const group=document.createElement('section')
  group.className='credit-group'
  const heading=document.createElement('h3')
  const profile=document.createElement('a')
  profile.href=creator.profile_url
  profile.textContent=creator.display_name
  external(profile)
  const count=document.createElement('span')
  count.textContent=creator.works.length+(creator.works.length===1?' work':' works')
  heading.append(profile,count)
  const works=document.createElement('ul')
  creator.works.forEach(work=>{
   const item=document.createElement('li')
   const link=document.createElement('a')
   link.href=work.post_url
   external(link)
   if(work.thumb){
    const thumb=document.createElement('img')
    thumb.src='assets/'+work.thumb
    thumb.alt=''
    if(work.thumb_position)thumb.style.objectPosition=work.thumb_position
    link.append(thumb)
   }
   const copy=document.createElement('span')
   const place=document.createElement('strong')
   place.textContent=work.used_in.join(', ')
   const post=document.createElement('small')
   post.textContent='Original post'
   copy.append(place,post)
   link.append(copy)
   item.append(link)
   works.append(item)
  })
  group.append(heading,works)
  list.append(group)
 })
 $('heading').textContent='Image credits'
 $('content').replaceChildren(list)
 cancelTrip()
 showInfo()
}
$('skills-link').onclick=()=>{
 cancelTrip()
 skills.showModal()
 skills.querySelector('.skills-scroll').scrollTop=0
}
// The previous section can still be folding above the one just opened.
const skillIndex=skills.querySelector('.skills-index')
skillIndex.addEventListener('toggle',async ({target})=>{
 if(!skills.open||!target.open)return
 // Native details can fire toggle before its content transition starts.
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
 await Promise.allSettled(skillIndex.getAnimations({subtree:true}).map(animation=>animation.finished))
 if(skills.open&&target.open){
  target.scrollIntoView({block:'nearest',behavior:stopped?'instant':'smooth'})
 }
},true)
skills.onclose=()=>{
 if(!$('about').inert)$('skills-link').focus({preventScroll:true})
 coast()
}
document.querySelectorAll('[data-project]').forEach(btn=>{
 const i=projects.findIndex(project=>(project.repo||project.id)===btn.dataset.project)
 btn.onclick=()=>openProject(projects[i],i)
})
document.querySelectorAll('.social a').forEach(external)
$('dismiss').onclick=()=>dialog.close()
dialog.onclose=coast
dialog.onclick=e=>{
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
let feedback
$('copy-mail').onclick=async()=>{
 const email=document.querySelector('.address a')
 try{
  await navigator.clipboard.writeText(email.textContent)
  $('feedback').textContent='Email copied'
 }catch{
  const range=document.createRange()
  range.selectNodeContents(email)
  getSelection().removeAllRanges()
  getSelection().addRange(range)
  $('feedback').textContent='Email selected'
 }
 clearTimeout(feedback)
 feedback=setTimeout(()=>$('feedback').textContent='',2000)
}
const linkedScene=scenes.indexOf(location.hash.slice(1))
if(linkedScene>=0)window.scrollTo(0,linkedScene*sceneHeight)
progress=scrollPosition()
layout()
document.fonts.ready.then(layout)
setMotion(stopped)
