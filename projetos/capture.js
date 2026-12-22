// Share from a second user gesture, after asynchronous PNG encoding.
window.captureControls = function(parent, render, en=false){
 const button=document.createElement('button'), share=document.createElement('button');
 const save=document.createElement('a'), message=document.createElement('small');
 button.textContent=en?'Capture 3D':'Capturar 3D';
 share.textContent=en?'Share':'Compartilhar';
 save.textContent=en?'Save PNG':'Salvar PNG';
 save.download='Guilda-CG.png';
 message.setAttribute('role','status');
 message.textContent=en?'3D only, without camera.':'Somente 3D, sem câmera.';
 parent.append(button,share,save,message);
 let url,file,version=0;
 parent.dataset.guildaUi='';
 const persistent=parent.id==='tools';
 if(persistent)window.addEventListener('pagehide',reset);
 function reset(){
   version++;
   if(url)URL.revokeObjectURL(url);
   file=url=null;button.disabled=false;
   share.hidden=save.hidden=true;
   save.removeAttribute('href');
 }
 reset();
 button.onclick=async()=>{
   reset();const id=version;button.disabled=true;
   try{
     const blob=await render();
     if(id!==version || !parent.isConnected)return;
     if(!blob?.size || blob.type!=='image/png')throw Error();
     file=new File([blob],save.download,{type:'image/png'});
     save.href=url=URL.createObjectURL(blob);
     save.hidden=false;
     try{share.hidden=!navigator.share||!navigator.canShare?.({files:[file]})}catch{share.hidden=true}
     message.textContent=en?'3D ready • no camera':'3D pronto • sem câmera';
   }catch{
     message.textContent=en?'Capture unavailable':'Captura indisponível';
   }finally{if(id===version)button.disabled=false}
 };
 share.onclick=async()=>{
   try{await navigator.share({files:[file]})}
   catch(e){if(e.name!=='AbortError')message.textContent=save.textContent}
 };
 return reset;
};
