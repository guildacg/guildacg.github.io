// Optional WebXR DOM overlay. Keep the normal scene usable without it.
window.aquaOverlay=function(en=false){
 const root=document.createElement('div'), bar=document.createElement('div');
 root.style.cssText='display:none;pointer-events:none;background:transparent';
 bar.style.cssText='position:fixed;bottom:calc(10px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px;max-width:96vw;width:max-content;color:white;background:#081b42df;border-radius:18px;padding:7px;pointer-events:auto;font:600 13px system-ui';
 root.append(bar);document.body.append(root);
 bar.addEventListener('beforexrselect',e=>e.preventDefault());
 bar.addEventListener('pointerdown',e=>e.stopPropagation());
 const warning=document.createElement('span');
 warning.textContent=en?'Tracking paused • move slowly':'Rastreamento pausado • mova devagar';
 warning.hidden=true;bar.append(warning);
 let pending,deadline;
 const reset=captureControls(bar,()=>new Promise((resolve,reject)=>{
   pending=resolve;
   deadline=setTimeout(()=>{if(pending===resolve){pending=null;reject()}},2500);
 }),en);
 return {
   tracking(ok){if(warning.hidden!==ok)warning.hidden=ok},
   options:{optionalFeatures:['local-floor','dom-overlay'],domOverlay:{root}},
   connect(session,recenter,swap,exit){
     if(!session.domOverlayState)return;
     for(const [label,fn] of [['−',()=>recenter(-.04)],['+',()=>recenter(.04)],[en?'Recenter':'Centralizar',()=>recenter(0)],[en?'Switch':'Trocar',swap],[en?'Exit':'Sair',exit]]){
       const b=document.createElement('button');b.textContent=label;b.onclick=fn;bar.append(b);
     }
     for(const b of bar.querySelectorAll('button,a'))b.style.cssText='position:static;background:#164f71;color:white;border-radius:14px;padding:10px;font:600 13px system-ui;touch-action:manipulation';
     root.style.display='block';
   },
   frame(gl,b){
     if(!pending)return;
     const done=pending;pending=null;clearTimeout(deadline);
     try{
       const w=b.width,h=b.height;
       if(w*h>8000000)throw Error();
       const pixels=new Uint8Array(w*h*4);
       gl.readPixels(b.x,b.y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
       const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
       const ctx=canvas.getContext('2d'),img=ctx.createImageData(w,h);
       let visible=false;
       for(let y=0;y<h;y++){
         const row=pixels.subarray(y*w*4,(y+1)*w*4);
         img.data.set(row,(h-y-1)*w*4);
         if(!visible)visible=row.some(x=>x!==0);
       }
       if(!visible)throw Error();
       ctx.putImageData(img,0,0);canvas.toBlob(done);
     }catch{done(null)}
   },
   dispose(){clearTimeout(deadline);reset();root.remove();pending?.(null);pending=null}
 };
};
