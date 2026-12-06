window.addEventListener('message',function(event){
  if(event.origin!==window.location.origin)return;
  const frame=document.getElementById('c-engine-frame');
  if(!frame||event.source!==frame.contentWindow||!event.data||event.data.type!=='merso-contraception-engine-height')return;
  const height=Number(event.data.height);
  if(Number.isFinite(height))frame.style.height=Math.max(1100,Math.min(10000,height+8))+'px';
});
