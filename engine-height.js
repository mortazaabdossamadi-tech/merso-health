
(function(){
  const sendHeight=()=>{
    const height=Math.max(document.body?.scrollHeight||0,document.documentElement?.scrollHeight||0);
    if(window.parent!==window)window.parent.postMessage({type:'merso-contraception-engine-height',height},location.origin);
  };
  window.addEventListener('load',()=>{sendHeight();setTimeout(sendHeight,250);setTimeout(sendHeight,900);});
  window.addEventListener('resize',sendHeight);
  if(window.MutationObserver&&document.body)new MutationObserver(sendHeight).observe(document.body,{childList:true,subtree:true,attributes:true});
})();
