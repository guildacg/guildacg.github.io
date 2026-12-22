// One immersive session adapter for the two Aqua Rush renderers.
'use strict'
window.aquaXR=function({app,listen,cv,box,ink,sea,txt,lite,gold,scoreText,panel4,simulate,arena,mat,rotY,tr,unit,add,size,clamp,PI,sin,cos,setupGraphics,getGL}){
async function detectXR(){
 let a=app;a.xrOK=false
 if(!a.renderer){a.xrStatus='É preciso ativar o WebGL para usar VR';return}
 if(!window.isSecureContext||!navigator.xr||!window.XRWebGLLayer)return
 try{a.xrOK=await navigator.xr.isSessionSupported('immersive-vr')}catch{}
}
function scoreboard(g,s){
 const t=sayAqua
 const title=g.end?(g.end==='empty'?t('SEM ÁGUA','OUT OF WATER'):t('TEMPO ESGOTADO','TIME UP'))+' • '+scoreText(g.score)+' PTS':
   t('NV. ','LV. ')+g.level+'    '+scoreText(g.score)+' / '+scoreText(g.goal)+' PTS     •     '+Math.ceil(g.time)+' s'
 const swap=s.ar?t('Trocar','Switch'):t('Grip troca','Grip to switch')
 const line=s.lost?t('Aponte o controle','Point the controller'):g.end?(s.ar?t('Toque para reiniciar','Tap to restart'):t('Gatilho para reiniciar','Trigger to restart')):
   app.notice?.end>g.t?app.notice.text:g.g.name+'   •   '+g.ammo[g.selected]+t(' cargas',' shots')+'   •   '+swap
 if(s.last===title+line)return
 s.last=title+line;s.dirty=true
 const c=s.img.getContext('2d')
 c.clearRect(0,0,1024,224);box(c,9,8,1006,207,44,ink,sea,8)
 txt(c,title,512,71,57,g.time<12?'#ffae72':lite,'center','Pop',0,ink,950)
 txt(c,line,512,153,44,gold,'center','Pop',0,ink,950)
}
async function enterXR(ar=false){
 if(app.session||(!ar&&!app.xrOK)||app.waitXR)return
 app.waitXR=true;app.xrStatus=''
 let session=null,ready=false,overlay=null
 try{
  listen()
  if(ar)overlay=window.aquaOverlay?.(aquaEN)
  session=await Guilda.requestXR(ar?'immersive-ar':'immersive-vr',overlay?.options??{optionalFeatures:['local-floor']})
  app.session=session
  session.addEventListener('end',()=>{
    overlay?.dispose()
    app.session=null;app.time0=performance.now();app.waitXR=false;app.hold=false
    if(ready)app.menu()
    else app.to(ar?'menu':'vr')
  })
  const gl=getGL()
  if(gl.makeXRCompatible)await gl.makeXRCompatible()
  if(!app.renderer)setupGraphics()
  if(!app.renderer)throw Error('WebGL indisponível')
  const layer=new XRWebGLLayer(session,gl,{alpha:ar,antialias:true})
  session.updateRenderState({baseLayer:layer,depthNear:.025,depthFar:100})
  const space=await session.requestReferenceSpace('local-floor').catch(()=>session.requestReferenceSpace('local'))
  let origin=null,held=null,last=0,hand=null;let arScale=ar ? .26 : 1,yaw=0
  const g=app.game
  const classic=aquaQuery.get('controls')==='classic'
  let x=0,z=0,vx=0,vz=0,exiting=false
  function release(){
    app.hold=false;held=null;last=0;vx=vz=0;g.queue.length=0
  }
  function reset(delta=0){
    if(ar)arScale=clamp(arScale+delta,.14,.46)
    origin=null;x=z=0;release()
  }
  async function exit(){
    if(exiting)return
    exiting=true;release()
    try{await session.end()}catch{exiting=false}
  }
  overlay?.connect(session,reset,()=>app.switch(),exit)
  const sign={ar,img:cv(1024,224),dirty:true}
  // Translate the player within the booth without rotating the horizon.
  function move(inputs,dt){
    const sticks=inputs.filter(i=>i.gamepad?.axes.length>=2)
    const pad=(sticks.find(i=>i.handedness==='left')||sticks[0])?.gamepad
    const axes=pad?.axes,index=axes?.length>=4?2:0
    const a=axes?.[index]||0,b=axes?.[index+1]||0,r=Math.hypot(a,b)
    const speed=r>.18 ? .8*clamp((r-.18)/.82,0,1)/r:0
    const k=1-Math.exp(-12*dt)
    vx+=(a*speed-vx)*k;vz+=(b*speed-vz)*k
    x=clamp(x+vx*dt,-1.55,1.55);z=clamp(z+vz*dt,-.65,.6)
  }
  // Grip anchors the blaster. The pointing ray drives its barrel and hit test.
  function aim(pose,tracked,grip){
    const transform=mat(rotY(-yaw),tr(-origin[0],-origin[1],-origin[2]))
    const m=mat(transform,pose.transform.matrix)
    const anchor=grip?mat(transform,grip.transform.matrix):m
    m[12]=anchor[12]/arScale+x;m[13]=anchor[13]/arScale;m[14]=anchor[14]/arScale+z
    const o=[m[12],m[13],m[14]],d=unit([-m[8],-m[9],-m[10]]),s=g.g.scale*.59
    const model=tracked?mat(m,tr(0,-g.g.nozzle*s,-s*.27),rotY(PI/2),size(s)):null
    let v=tracked?add(o,d,s*.77):add(add(o,d,.22),[0,-.14,0])
    return {o,d,v,model}
  }
  function controller(f,src){
    if(!src)return null
    const p=f.getPose(src.targetRaySpace,space)
    if(!p)return null
    const tracked=src.targetRayMode==='tracked-pointer'
    const grip=tracked&&!classic&&src.gripSpace?f.getPose(src.gripSpace,space):null
    return aim(p,tracked,grip)
  }
  space.addEventListener('reset',()=>reset())
  session.addEventListener('visibilitychange',release)
  session.addEventListener('selectstart',e=>{
    if(!origin||!last||exiting||session.visibilityState!=='visible')return
    const ray=controller(e.frame,e.inputSource)
    if(!ray)return
    if(g.end){app.begin(false);last=0;return}
    hand=held=e.inputSource;app.hold=true;g.pull(ray)
  })
  session.addEventListener('selectend',e=>{if(held===e.inputSource){held=null;app.hold=false}})
  session.addEventListener('squeezestart',e=>{
    if(!g.end&&last&&session.visibilityState==='visible'){hand=e.inputSource;app.switch()}
  })
  function frame(t,f){
   if(app.session!==session)return
   session.requestAnimationFrame(frame)
   const pose=f.getViewerPose(space)
   if(exiting||!pose||session.visibilityState!=='visible'||!app.renderer||(ar&&pose.emulatedPosition)){
     release();overlay?.tracking(false);return
   }
   overlay?.tracking(true)
   if(!origin){
    const p=pose.transform.position,m=pose.transform.matrix
    yaw=(ar||!classic)?Math.atan2(m[8],m[10]):0
    const offset=ar?Math.max(.2,2.3-6*arScale):0
    origin=[p.x-sin(yaw)*offset,p.y-(ar?2.45:1.65)*arScale,p.z-cos(yaw)*offset]
   }
   const inputs=[...session.inputSources]
   if(inputs.some(i=>i.gamepad?.mapping==='xr-standard'&&i.gamepad.buttons[5]?.pressed)){
     exit();return
   }
   if(held&&!inputs.includes(held))release()
   if(!inputs.includes(hand))hand=inputs.find(s=>s.handedness==='right')||inputs[0]
   const dt=last?clamp(.001*(t-last),0,.05):0
   if(!ar&&!classic&&!g.end)move(inputs,dt)
   const src=held||hand
   const pointer=controller(f,src)
   sign.lost=!ar&&!pointer
   if(!pointer&&(held||sign.lost))release()
   const ray=pointer||aim(pose,false)
   last=t
   if(!g.end&&!sign.lost)simulate(dt,ray,!!held&&!!pointer)
   const eye=aim(pose,false).o,sc=arena(g,g.t,eye,true,ar)
   if(!g.end&&!sign.lost){
    let hit=g.pick(ray.o,ray.d,g.g.radius),pos=add(hit.p,ray.d,-.024)
    sc.items.push(['flash',panel4(...pos,.143,.143),hit.t?[.39,1,.69,1]:[1,.91,.37,1]])
    sc.items.push(['pearl',panel4(...pos,.05,.05)])
   }else{sign.plane=panel4(0,2.55,-4.54,4.64,1.016)}
   if(!g.end)sign.plane=ar?panel4(0,4.85,-5.35,3.55,.78):panel4(0,4.62,-5.55,4.64,1.016)
   scoreboard(g,sign)
   app.renderer.clear(layer.framebuffer,layer.framebufferWidth,layer.framebufferHeight,ar)
   for(let view of pose.views){
    const b=layer.getViewport(view);gl.viewport(b.x,b.y,b.width,b.height)
    let vp=mat(view.projectionMatrix,view.transform.inverse.matrix,tr(...origin),rotY(yaw),size(arScale),tr(-x,0,-z))
    const prop=ray.model?{i:g.selected,m:ray.model,vp,eye}:null
    app.renderer.paint(sc,vp,prop,true,sign)
    overlay?.frame(gl,b)
   }
  }
  if(app.session!==session)return
  ready=true;app.begin(false);session.requestAnimationFrame(frame)
 }catch(e){
  if(session)try{await session.end()}catch{}
  overlay?.dispose();console.warn('WebXR',e);app.waitXR=false;app.session=null;app.xrStatus='Não foi possível iniciar. Verifique o dispositivo.'
  app.to(ar?'menu':'vr')
 }
}
return {detectXR,enterXR}
}
